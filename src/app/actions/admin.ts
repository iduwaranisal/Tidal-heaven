"use server";

import { cookies } from "next/headers";
import { revalidatePath, revalidateTag } from "next/cache";
import { ObjectId } from "mongodb";
import ical from "node-ical";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import {
  COOKIE_NAME,
  createSessionToken,
  isAdminAuthenticated,
} from "@/lib/adminAuth";
import { hasOverlappingBooking } from "@/lib/availability";
import {
  uploadBufferToCloudinary,
  deleteFromCloudinaryByUrl,
} from "@/lib/cloudinary";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function serialize(doc: unknown): any {
  return JSON.parse(JSON.stringify(doc));
}

function revalidateAll() {
  revalidateTag("site-data", "max");
  revalidatePath("/");
  revalidatePath("/booking");
  revalidatePath("/places");
  revalidatePath("/admin");
}

export async function checkAdminAuthAction(): Promise<boolean> {
  return isAdminAuthenticated();
}

export async function loginAdminAction(
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const expected = process.env.ADMIN_PASSWORD || "TidalHeaven2026!";
  if (!password || password !== expected) {
    return { ok: false, error: "Invalid admin password" };
  }
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return { ok: true };
}

export async function logoutAdminAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getAdminDashboardDataAction() {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized");
  }
  await ensureSeeded();
  const db = await getDb();
  const [bookings, rooms, settings, gallery, destinations, reviews] =
    await Promise.all([
      db.collection("bookings").find({}).sort({ checkIn: 1, createdAt: -1 }).toArray(),
      db.collection("rooms").find({}).toArray(),
      db.collection("settings").findOne({ key: "site_settings" }),
      db.collection("gallery").find({}).sort({ order: 1 }).toArray(),
      db.collection("destinations").find({}).sort({ order: 1 }).toArray(),
      db.collection("reviews").find({}).sort({ order: 1 }).toArray(),
    ]);

  return serialize({
    bookings,
    rooms,
    settings,
    gallery,
    destinations,
    reviews,
  });
}

export async function createManualBookingAction(payload: {
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestPhone?: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!(await isAdminAuthenticated())) return { ok: false, error: "Unauthorized" };
  await ensureSeeded();

  const { roomId, checkIn, checkOut, guests, guestName, guestPhone } = payload;
  if (!roomId || !checkIn || !checkOut || !guestName) {
    return { ok: false, error: "Missing required fields" };
  }

  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  const nights = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  if (Number.isNaN(nights) || nights <= 0) {
    return { ok: false, error: "Invalid date range" };
  }

  const overlap = await hasOverlappingBooking(roomId, checkIn, checkOut);
  if (overlap) {
    return {
      ok: false,
      error: "Dates overlap with an existing booking (including apartment/room conflicts).",
    };
  }

  const db = await getDb();
  const room = await db.collection("rooms").findOne({ id: roomId });
  await db.collection("bookings").insertOne({
    roomId,
    roomName: room?.name || roomId,
    checkIn,
    checkOut,
    nights,
    guests: Number(guests || 1),
    guestName,
    guestPhone: guestPhone || "",
    guestEmail: "",
    specialNotes: "",
    totalUsd: room ? Number(room.priceUsd) * nights : 0,
    totalLkr: 0,
    discountPercent: 0,
    source: "manual",
    status: "confirmed",
    createdAt: new Date().toISOString(),
  });

  revalidateAll();
  return { ok: true };
}

export async function updateBookingStatusAction(id: string, status: string) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  if (!ObjectId.isValid(id)) throw new Error("Invalid booking ID");
  const db = await getDb();
  await db.collection("bookings").updateOne({ _id: new ObjectId(id) }, { $set: { status } });
  revalidateAll();
  return { ok: true };
}

export async function deleteBookingAction(id: string) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  if (!ObjectId.isValid(id)) throw new Error("Invalid booking ID");
  const db = await getDb();
  await db.collection("bookings").deleteOne({ _id: new ObjectId(id) });
  revalidateAll();
  return { ok: true };
}

export async function syncIcalFeedsAction() {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  await ensureSeeded();
  const db = await getDb();
  const settings = await db.collection("settings").findOne({ key: "site_settings" });
  const icalImports: Record<string, string | string[]> = settings?.icalImports || {};

  const summary: Array<{ roomId: string; imported: number; errors?: string[] }> = [];

  for (const [roomId, rawUrls] of Object.entries(icalImports)) {
    const urls = (Array.isArray(rawUrls) ? rawUrls : [rawUrls])
      .map((u) => (typeof u === "string" ? u.trim() : ""))
      .filter(Boolean);

    if (urls.length === 0) continue;

    const seenUids: string[] = [];
    let imported = 0;
    const errors: string[] = [];

    for (const url of urls) {
      try {
        const events = await ical.async.fromURL(url);
        for (const item of Object.values(events)) {
          if (!item || item.type !== "VEVENT") continue;
          const start = item.start ? new Date(item.start) : null;
          const end = item.end ? new Date(item.end) : null;
          if (!start || !end || Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
            continue;
          }

          const checkIn = start.toISOString().slice(0, 10);
          const checkOut = end.toISOString().slice(0, 10);
          const nights = Math.max(
            1,
            Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
          );
          const uid = String(item.uid || `${roomId}-${checkIn}-${checkOut}`);
          seenUids.push(uid);

          await db.collection("bookings").updateOne(
            { roomId, source: "ical", externalUid: uid },
            {
              $set: {
                roomId,
                roomName: roomId,
                checkIn,
                checkOut,
                nights,
                guests: 1,
                guestName: String(item.summary || "External iCal Reservation"),
                guestPhone: "",
                guestEmail: "",
                specialNotes: String(item.description || "Synced via iCal"),
                totalUsd: 0,
                totalLkr: 0,
                discountPercent: 0,
                source: "ical",
                status: "confirmed",
                externalUid: uid,
                updatedAt: new Date().toISOString(),
              },
              $setOnInsert: { createdAt: new Date().toISOString() },
            },
            { upsert: true }
          );
          imported++;
        }
      } catch (err) {
        errors.push(`${url}: ${String(err)}`);
      }
    }

    if (seenUids.length > 0) {
      await db.collection("bookings").deleteMany({
        roomId,
        source: "ical",
        externalUid: { $nin: seenUids },
      });
    }

    summary.push({
      roomId,
      imported,
      ...(errors.length > 0 ? { errors } : {}),
    });
  }

  revalidateAll();
  return { ok: true, summary };
}

export async function uploadImageAction(
  formData: FormData
): Promise<{ ok: boolean; src?: string; error?: string }> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, error: "Unauthorized" };
  }

  const file = formData.get("file") as File | null;
  const title = (formData.get("title") as string) || "Tidal Heaven Photo";
  const category = (formData.get("category") as string) || "Gallery";
  const addToGallery = formData.get("addToGallery") !== "false";
  const oldSrc = (formData.get("oldSrc") as string) || "";

  if (!file) return { ok: false, error: "No file uploaded" };

  const db = await getDb();
  if (addToGallery) {
    const count = await db.collection("gallery").countDocuments();
    if (count >= 30) {
      return { ok: false, error: "Gallery limit reached (maximum 30 images)." };
    }
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const src = await uploadBufferToCloudinary(buffer, "tidal-heaven/uploads");

  if (oldSrc) {
    await deleteFromCloudinaryByUrl(oldSrc);
  }

  if (addToGallery) {
    const count = await db.collection("gallery").countDocuments();
    await db.collection("gallery").insertOne({ src, title, category, order: count });
  }

  revalidateAll();
  return { ok: true, src };
}

export async function saveSettingsAction(data: Record<string, unknown>) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  await ensureSeeded();
  const clean = { ...data };
  delete clean._id;
  const db = await getDb();
  await db
    .collection("settings")
    .updateOne({ key: "site_settings" }, { $set: clean }, { upsert: true });
  revalidateAll();
  return { ok: true };
}

export async function saveRoomAction(data: Record<string, unknown>) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  await ensureSeeded();
  const { id, ...rest } = data;
  delete rest._id;
  const db = await getDb();
  await db.collection("rooms").updateOne({ id }, { $set: rest });
  revalidateAll();
  return { ok: true };
}

export async function saveDestinationAction(data: Record<string, unknown>) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  await ensureSeeded();
  const { _id, ...rest } = data;
  const db = await getDb();
  if (typeof _id === "string" && ObjectId.isValid(_id)) {
    await db
      .collection("destinations")
      .updateOne({ _id: new ObjectId(_id) }, { $set: rest });
  } else {
    await db.collection("destinations").insertOne(rest);
  }
  revalidateAll();
  return { ok: true };
}

export async function addReviewAction(data: {
  name: string;
  location: string;
  rating: number;
  quote: string;
  source?: string;
}) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  await ensureSeeded();
  const db = await getDb();
  await db.collection("reviews").insertOne({
    name: data.name.trim() || "Google Guest",
    location: data.location.trim() || "Google Review",
    rating: Math.min(5, Math.max(1, Number(data.rating || 5))),
    quote: data.quote.trim(),
    source: data.source || "google",
    status: "approved",
    createdAt: new Date().toISOString(),
    order: -1,
  });
  revalidateAll();
  return { ok: true };
}

export async function approveReviewAction(id: string) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  if (!ObjectId.isValid(id)) throw new Error("Invalid review ID");
  const db = await getDb();
  await db
    .collection("reviews")
    .updateOne({ _id: new ObjectId(id) }, { $set: { status: "approved" } });
  revalidateAll();
  return { ok: true };
}

export async function deleteContentAction(
  type: "gallery" | "destination" | "review",
  id: string
) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  if (!ObjectId.isValid(id)) throw new Error("Invalid ID");
  const db = await getDb();
  const colMap = {
    gallery: "gallery",
    destination: "destinations",
    review: "reviews",
  } as const;
  const col = colMap[type];

  if (type === "gallery") {
    const item = await db.collection("gallery").findOne({ _id: new ObjectId(id) });
    if (item?.src && typeof item.src === "string") {
      await deleteFromCloudinaryByUrl(item.src);
    }
  }

  await db.collection(col).deleteOne({ _id: new ObjectId(id) });
  revalidateAll();
  return { ok: true };
}
