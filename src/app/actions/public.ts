"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { getBlockedDatesForRoom, hasOverlappingBooking } from "@/lib/availability";
import { sendBookingEmail } from "@/lib/mailer";
import { LONG_STAY_DISCOUNTS, USD_TO_LKR_RATE } from "@/data/property";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function serialize(doc: unknown): any {
  return JSON.parse(JSON.stringify(doc));
}

export async function getSiteDataAction() {
  await ensureSeeded();
  const db = await getDb();

  const [rooms, settings, gallery, destinations, reviews] = await Promise.all([
    db.collection("rooms").find({}).toArray(),
    db.collection("settings").findOne({ key: "site_settings" }),
    db.collection("gallery").find({}).sort({ order: 1 }).toArray(),
    db.collection("destinations").find({}).sort({ order: 1 }).toArray(),
    db.collection("reviews").find({ status: { $ne: "pending" } }).sort({ order: 1 }).toArray(),
  ]);

  const hdrs = await headers();
  const countryHeader =
    hdrs.get("x-vercel-ip-country") || hdrs.get("cf-ipcountry") || "";
  const detectedCurrency = countryHeader.toUpperCase() === "LK" ? "LKR" : "USD";

  return serialize({
    rooms,
    settings: settings
      ? {
          usdToLkrRate: settings.usdToLkrRate,
          longStayDiscounts: settings.longStayDiscounts,
          heroImage:
            settings.heroImage ||
            "https://res.cloudinary.com/e45fjydn/image/upload/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg",
          hostImage:
            settings.hostImage ||
            "https://res.cloudinary.com/e45fjydn/image/upload/v1796205784/tidal-heaven/host-chanaka.jpg",
          logoImage:
            settings.logoImage ||
            "https://res.cloudinary.com/e45fjydn/image/upload/v1796205788/tidal-heaven/logo.jpg",
          aboutImage1:
            settings.aboutImage1 ||
            "https://res.cloudinary.com/e45fjydn/image/upload/v1796205782/tidal-heaven/exterior-entrance.jpg",
          aboutImage2:
            settings.aboutImage2 ||
            "https://res.cloudinary.com/e45fjydn/image/upload/v1796205765/tidal-heaven/beach-sign.jpg",
          propertyInfo: settings.propertyInfo || null,
          faqs: settings.faqs || null,
        }
      : null,
    gallery,
    destinations,
    reviews,
    detectedCountry: countryHeader || "US",
    detectedCurrency,
  });
}

export async function getBlockedDatesAction(roomId: string): Promise<string[]> {
  await ensureSeeded();
  return getBlockedDatesForRoom(roomId || "two-bedroom-full-apartment");
}

export async function createDirectBookingAction(payload: {
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  monitorRequested?: boolean;
  laptopRentalRequested?: boolean;
  specialNotes?: string;
}): Promise<{ ok: boolean; error?: string; bookingId?: string }> {
  await ensureSeeded();
  const {
    roomId,
    checkIn,
    checkOut,
    guests,
    guestName,
    guestPhone,
    guestEmail,
    monitorRequested,
    laptopRentalRequested,
    specialNotes,
  } = payload;

  if (!roomId || !checkIn || !checkOut || !guestName || !guestPhone) {
    return { ok: false, error: "Missing required booking fields." };
  }

  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  const nights = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  if (Number.isNaN(nights) || nights <= 0) {
    return { ok: false, error: "Check-out date must be after check-in date." };
  }

  const overlap = await hasOverlappingBooking(roomId, checkIn, checkOut);
  if (overlap) {
    return {
      ok: false,
      error:
        "Selected dates overlap with an existing booking. Please choose different dates.",
    };
  }

  const db = await getDb();
  const room = await db.collection("rooms").findOne({ id: roomId });
  if (!room) {
    return { ok: false, error: "Room not found." };
  }

  const settings = await db.collection("settings").findOne({ key: "site_settings" });
  const usdToLkrRate: number = settings?.usdToLkrRate ?? USD_TO_LKR_RATE;
  const tiers: Array<{ minNights: number; percent: number; label: string }> =
    settings?.longStayDiscounts ?? LONG_STAY_DISCOUNTS;

  const sortedTiers = [...tiers].sort((a, b) => b.minNights - a.minNights);
  const discount = sortedTiers.find((t) => nights >= t.minNights) ?? null;

  const baseUsd = Number(room.priceUsd) * nights;
  const totalUsd = discount
    ? Math.round(baseUsd * (1 - discount.percent / 100))
    : baseUsd;
  const totalLkr = Math.round(totalUsd * usdToLkrRate);

  const doc = {
    roomId,
    roomName: room.name,
    checkIn,
    checkOut,
    nights,
    guests: Number(guests || 1),
    guestName,
    guestPhone,
    guestEmail: guestEmail || "",
    monitorRequested: Boolean(monitorRequested),
    laptopRentalRequested: Boolean(laptopRentalRequested),
    specialNotes: specialNotes || "",
    totalUsd,
    totalLkr,
    discountPercent: discount?.percent || 0,
    source: "direct",
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  const result = await db.collection("bookings").insertOne(doc);

  await sendBookingEmail(
    {
      roomName: room.name,
      checkIn,
      checkOut,
      nights,
      guests: doc.guests,
      guestName,
      guestPhone,
      guestEmail,
      totalUsd,
      totalLkr,
      discountPercent: discount?.percent,
      monitorRequested: doc.monitorRequested,
      laptopRentalRequested: doc.laptopRentalRequested,
      specialNotes: doc.specialNotes,
      source: "direct",
    },
    settings?.hostEmail
  );

  revalidatePath("/booking");
  revalidatePath("/admin");
  return { ok: true, bookingId: result.insertedId.toString() };
}

export async function getApprovedReviewsAction() {
  await ensureSeeded();
  const db = await getDb();
  const reviews = await db
    .collection("reviews")
    .find({ status: { $ne: "pending" } })
    .sort({ order: 1, createdAt: -1 })
    .toArray();
  return serialize(reviews);
}

export async function submitGuestReviewAction(payload: {
  name: string;
  location?: string;
  rating: number;
  quote: string;
}): Promise<{ ok: boolean; error?: string }> {
  await ensureSeeded();
  if (!payload.name?.trim() || !payload.quote?.trim()) {
    return { ok: false, error: "Name and review message are required." };
  }
  const db = await getDb();
  await db.collection("reviews").insertOne({
    name: payload.name.trim(),
    location: (payload.location || "Guest").trim(),
    rating: Math.min(5, Math.max(1, Number(payload.rating || 5))),
    quote: payload.quote.trim(),
    source: "guest",
    status: "pending",
    createdAt: new Date().toISOString(),
    order: -1,
  });
  revalidatePath("/admin");
  return { ok: true };
}
