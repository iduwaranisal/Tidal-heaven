"use server";

import { cookies } from "next/headers";
import { revalidatePath, updateTag } from "next/cache";
import { ObjectId } from "mongodb";
import ical from "node-ical";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import {
  COOKIE_NAME,
  createSessionToken,
  isAdminAuthenticated,
} from "@/lib/adminAuth";
import {
  findOverlappingBookings,
  isRangeUnavailable,
} from "@/lib/availability";
import { createUploadSignature, isUploadedImageUrl } from "@/lib/cloudinary";
import { deleteUnusedImages, repointImage } from "@/lib/imageRefs";
import { addDays, isDateKey, nightsBetween } from "@/lib/dates";
import { ROOM_IDS } from "@/lib/roomConflicts";
import {
  LONG_STAY_DISCOUNTS,
  SITE_IMAGE_DEFAULTS,
  USD_TO_LKR_RATE,
  getLongStayDiscount,
  sortRooms,
  type LongStayDiscountTier,
} from "@/data/property";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function serialize(doc: unknown): any {
  return JSON.parse(JSON.stringify(doc));
}

function revalidateAll() {
  updateTag("site-data");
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
  const [bookings, rooms, settings, gallery, destinations, reviews, blocks] =
    await Promise.all([
      db.collection("bookings").find({}).sort({ checkIn: 1, createdAt: -1 }).toArray(),
      db.collection("rooms").find({}).toArray(),
      db.collection("settings").findOne({ key: "site_settings" }),
      db.collection("gallery").find({}).sort({ order: 1 }).toArray(),
      db.collection("destinations").find({}).sort({ order: 1 }).toArray(),
      db.collection("reviews").find({}).sort({ order: 1 }).toArray(),
      db.collection("blocks").find({}).sort({ startDate: 1 }).toArray(),
    ]);

  return serialize({
    bookings,
    rooms: sortRooms(rooms),
    settings,
    gallery,
    destinations,
    reviews,
    blocks,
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

  if (!isDateKey(checkIn) || !isDateKey(checkOut) || checkOut <= checkIn) {
    return { ok: false, error: "Invalid date range" };
  }
  const nights = nightsBetween(checkIn, checkOut);

  if (await isRangeUnavailable(roomId, checkIn, checkOut)) {
    return {
      ok: false,
      error:
        "Dates overlap with an existing booking or closed dates (including apartment/room conflicts).",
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

export async function updateBookingAction(payload: {
  id: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestPhone?: string;
  specialNotes?: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!(await isAdminAuthenticated())) return { ok: false, error: "Unauthorized" };
  await ensureSeeded();

  const { id, roomId, checkIn, checkOut, guests, guestName, guestPhone, specialNotes } =
    payload;
  if (!ObjectId.isValid(id)) return { ok: false, error: "Invalid booking ID." };
  if (!roomId || !checkIn || !checkOut || !guestName.trim()) {
    return { ok: false, error: "Missing required fields." };
  }
  if (!isDateKey(checkIn) || !isDateKey(checkOut) || checkOut <= checkIn) {
    return { ok: false, error: "Check-out date must be after check-in date." };
  }

  const db = await getDb();
  const existing = await db.collection("bookings").findOne({ _id: new ObjectId(id) });
  if (!existing) return { ok: false, error: "Booking not found." };

  if (existing.status !== "cancelled") {
    if (await isRangeUnavailable(roomId, checkIn, checkOut, id)) {
      return {
        ok: false,
        error:
          "Dates overlap with another booking or closed dates (including apartment/room conflicts).",
      };
    }
  }

  const nights = nightsBetween(checkIn, checkOut);
  const room = await db.collection("rooms").findOne({ id: roomId });
  const settings = await db.collection("settings").findOne({ key: "site_settings" });
  const rate: number = settings?.usdToLkrRate ?? USD_TO_LKR_RATE;
  const tiers: LongStayDiscountTier[] =
    settings?.longStayDiscounts ?? LONG_STAY_DISCOUNTS;
  const discount = getLongStayDiscount(nights, tiers, roomId);
  const baseUsd = room ? Number(room.priceUsd) * nights : Number(existing.totalUsd || 0);
  const totalUsd = discount
    ? Math.round(baseUsd * (1 - discount.percent / 100))
    : baseUsd;
  const totalLkr = Math.round(totalUsd * rate);

  await db.collection("bookings").updateOne(
    { _id: existing._id },
    {
      $set: {
        roomId,
        roomName: room?.name || roomId,
        checkIn,
        checkOut,
        nights,
        guests: Number(guests || 1),
        guestName: guestName.trim(),
        guestPhone: (guestPhone || "").trim(),
        specialNotes: (specialNotes || "").trim(),
        totalUsd,
        totalLkr,
        discountPercent: discount?.percent || 0,
        updatedAt: new Date().toISOString(),
      },
    }
  );

  revalidateAll();
  return { ok: true };
}

export async function updateBookingStatusAction(
  id: string,
  status: "confirmed" | "cancelled"
): Promise<{ ok: boolean; error?: string }> {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  if (!ObjectId.isValid(id)) throw new Error("Invalid booking ID");
  if (status !== "confirmed" && status !== "cancelled") {
    throw new Error("Invalid booking status");
  }
  const db = await getDb();
  const booking = await db.collection("bookings").findOne({ _id: new ObjectId(id) });
  if (!booking) return { ok: false, error: "Booking not found." };

  // The dates of a cancelled booking may have been taken or closed since.
  if (
    booking.status === "cancelled" &&
    status === "confirmed" &&
    (await isRangeUnavailable(booking.roomId, booking.checkIn, booking.checkOut, id))
  ) {
    return {
      ok: false,
      error: "Cannot restore: those dates have since been booked or closed.",
    };
  }

  await db.collection("bookings").updateOne({ _id: booking._id }, { $set: { status } });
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

/**
 * Closes dates without a booking. `from` and `to` are the first and last
 * closed nights (both included).
 */
export async function createClosureAction(payload: {
  roomId: string;
  from: string;
  to: string;
  reason?: string;
  /** Close even though active bookings fall inside the range. */
  force?: boolean;
}): Promise<{ ok: boolean; error?: string; conflicts?: string[] }> {
  if (!(await isAdminAuthenticated())) return { ok: false, error: "Unauthorized" };

  const { roomId, from, to, reason, force } = payload;
  if (!(ROOM_IDS as readonly string[]).includes(roomId)) {
    return { ok: false, error: "Unknown room." };
  }
  if (!isDateKey(from) || !isDateKey(to) || to < from) {
    return { ok: false, error: "Invalid date range." };
  }
  if (nightsBetween(from, to) >= 730) {
    return { ok: false, error: "A closure cannot be longer than two years." };
  }
  const endDate = addDays(to, 1);

  if (!force) {
    const bookings = await findOverlappingBookings(roomId, from, endDate);
    if (bookings.length > 0) {
      return {
        ok: false,
        conflicts: bookings.map(
          (b) => `${b.guestName} (${b.roomName}): ${b.checkIn} to ${b.checkOut}`
        ),
      };
    }
  }

  const db = await getDb();
  await db.collection("blocks").insertOne({
    roomId,
    startDate: from,
    endDate,
    reason: String(reason || "").trim().slice(0, 200),
    createdAt: new Date().toISOString(),
  });
  revalidateAll();
  return { ok: true };
}

export async function deleteClosureAction(id: string) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  if (!ObjectId.isValid(id)) throw new Error("Invalid closure ID");
  const db = await getDb();
  await db.collection("blocks").deleteOne({ _id: new ObjectId(id) });
  revalidateAll();
  return { ok: true };
}

/** Throws unless the link returns a complete calendar file. */
async function fetchCalendar(url: string) {
  const res = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`The link answered with HTTP ${res.status}`);
  const text = (await res.text()).trim();
  // Login and error pages can answer 200, and a cut-off download has no end line.
  if (!/^BEGIN:VCALENDAR/i.test(text) || !/END:VCALENDAR$/i.test(text)) {
    throw new Error("The link did not return a complete calendar file");
  }
  return ical.sync.parseICS(text);
}

export async function syncIcalFeedsAction() {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  await ensureSeeded();
  const db = await getDb();
  const settings = await db.collection("settings").findOne({ key: "site_settings" });
  const icalImports: Record<string, string | string[]> = settings?.icalImports || {};

  const summary: Array<{
    roomId: string;
    imported: number;
    errors?: Array<{ url: string; reason: string }>;
  }> = [];

  for (const [roomId, rawUrls] of Object.entries(icalImports)) {
    const urls = (Array.isArray(rawUrls) ? rawUrls : [rawUrls])
      .map((u) => (typeof u === "string" ? u.trim() : ""))
      .filter(Boolean);

    if (urls.length === 0) continue;

    const seenUids: string[] = [];
    let imported = 0;
    const errors: Array<{ url: string; reason: string }> = [];

    for (const url of urls) {
      try {
        const events = await fetchCalendar(url);
        for (const item of Object.values(events)) {
          if (!item || item.type !== "VEVENT") continue;
          if (String(item.uid || "").endsWith("@tidalheaven.lk")) continue;
          // Still listed by the platform, even if its dates cannot be read below.
          if (item.uid) seenUids.push(String(item.uid));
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
        errors.push({ url, reason: err instanceof Error ? err.message : String(err) });
      }
    }

    // Remove cancelled reservations only when every link for this room was read.
    // After any failure we cannot tell which bookings came from the broken link.
    if (errors.length === 0) {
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

const MAX_GALLERY_IMAGES = 30;

export async function getUploadSignatureAction(convertToJpg: boolean) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  return createUploadSignature(Boolean(convertToJpg));
}

export async function addGalleryImageAction(payload: {
  src: string;
  title: string;
  category: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!(await isAdminAuthenticated())) return { ok: false, error: "Unauthorized" };
  if (!isUploadedImageUrl(payload.src)) {
    return { ok: false, error: "Invalid image address." };
  }
  await ensureSeeded();
  const db = await getDb();
  const gallery = db.collection("gallery");

  if ((await gallery.countDocuments()) >= MAX_GALLERY_IMAGES) {
    await deleteUnusedImages(db, [payload.src]);
    return { ok: false, error: `Gallery limit reached (maximum ${MAX_GALLERY_IMAGES} images).` };
  }

  // Deletions leave gaps, so counting documents could repeat an order number.
  const last = await gallery.find({}).sort({ order: -1 }).limit(1).next();
  await gallery.insertOne({
    src: payload.src,
    title: String(payload.title || "").trim() || "Tidal Heaven Photo",
    category: String(payload.category || "").trim() || "Gallery",
    order: Number(last?.order ?? -1) + 1,
  });
  revalidateAll();
  return { ok: true };
}

/** Swaps the file of one gallery photo; title, category and position stay. */
export async function replaceGalleryImageAction(
  id: string,
  newSrc: string
): Promise<{ ok: boolean; error?: string; alsoUpdated?: string[] }> {
  if (!(await isAdminAuthenticated())) return { ok: false, error: "Unauthorized" };
  if (!ObjectId.isValid(id)) return { ok: false, error: "Invalid ID" };
  if (!isUploadedImageUrl(newSrc)) return { ok: false, error: "Invalid image address." };

  const db = await getDb();
  const item = await db.collection("gallery").findOne({ _id: new ObjectId(id) });
  if (!item) {
    await deleteUnusedImages(db, [newSrc]);
    return { ok: false, error: "That photo no longer exists. Reload the page." };
  }

  await db.collection("gallery").updateOne({ _id: item._id }, { $set: { src: newSrc } });
  const alsoUpdated = await repointImage(db, item.src, newSrc);
  await deleteUnusedImages(db, [item.src]);
  revalidateAll();
  return { ok: true, alsoUpdated };
}

export async function reorderGalleryAction(
  orderedIds: string[]
): Promise<{ ok: boolean; error?: string }> {
  if (!(await isAdminAuthenticated())) return { ok: false, error: "Unauthorized" };
  const db = await getDb();
  const gallery = db.collection("gallery");

  const current = await gallery.find({}).project({ _id: 1 }).toArray();
  const currentIds = new Set(current.map((g) => g._id.toString()));
  const sameSet =
    Array.isArray(orderedIds) &&
    orderedIds.length === currentIds.size &&
    new Set(orderedIds).size === currentIds.size &&
    orderedIds.every((id) => currentIds.has(id));
  if (!sameSet) {
    return { ok: false, error: "The gallery changed elsewhere. Reload and try again." };
  }

  if (orderedIds.length > 0) {
    await gallery.bulkWrite(
      orderedIds.map((id, order) => ({
        updateOne: { filter: { _id: new ObjectId(id) }, update: { $set: { order } } },
      }))
    );
  }
  revalidateAll();
  return { ok: true };
}

export async function saveSettingsAction(data: Record<string, unknown>) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  await ensureSeeded();
  const clean = { ...data };
  delete clean._id;
  const db = await getDb();
  const settings = db.collection("settings");
  const before = await settings.findOne({ key: "site_settings" });
  await settings.updateOne({ key: "site_settings" }, { $set: clean }, { upsert: true });
  await deleteUnusedImages(
    db,
    Object.keys(SITE_IMAGE_DEFAULTS).map((field) => before?.[field])
  );
  revalidateAll();
  return { ok: true };
}

export async function saveRoomAction(data: Record<string, unknown>) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  await ensureSeeded();
  const { id, ...rest } = data;
  delete rest._id;
  const db = await getDb();
  const rooms = db.collection("rooms");
  const before = await rooms.findOne({ id });
  await rooms.updateOne({ id }, { $set: rest });
  await deleteUnusedImages(db, [before?.image, ...(before?.gallery ?? [])]);
  revalidateAll();
  return { ok: true };
}

export async function saveDestinationAction(data: Record<string, unknown>) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  await ensureSeeded();
  const { _id, ...rest } = data;
  const db = await getDb();
  const destinations = db.collection("destinations");
  if (typeof _id === "string" && ObjectId.isValid(_id)) {
    const before = await destinations.findOne({ _id: new ObjectId(_id) });
    await destinations.updateOne({ _id: new ObjectId(_id) }, { $set: rest });
    await deleteUnusedImages(db, [before?.image]);
  } else {
    await destinations.insertOne(rest);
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

  const item = await db.collection(col).findOne({ _id: new ObjectId(id) });
  await db.collection(col).deleteOne({ _id: new ObjectId(id) });
  // The file is kept if a room, banner or destination still shows it.
  await deleteUnusedImages(db, [item?.src, item?.image]);
  revalidateAll();
  return { ok: true };
}
