"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { getBlockedDatesForRoom, isRangeUnavailable } from "@/lib/availability";
import { isDateKey, nightsBetween, todayAtProperty } from "@/lib/dates";
import { sendBookingEmail } from "@/lib/mailer";
import { LONG_STAY_DISCOUNTS, USD_TO_LKR_RATE } from "@/data/property";
import { getCachedSiteData, normalizeAndDedupeReviews } from "@/lib/siteData";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function serialize(doc: unknown): any {
  return JSON.parse(JSON.stringify(doc));
}

export async function getSiteDataAction() {
  return getCachedSiteData();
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

  if (!isDateKey(checkIn) || !isDateKey(checkOut) || checkOut <= checkIn) {
    return { ok: false, error: "Check-out date must be after check-in date." };
  }
  if (checkIn < todayAtProperty()) {
    return { ok: false, error: "Check-in date cannot be in the past." };
  }
  const nights = nightsBetween(checkIn, checkOut);

  if (await isRangeUnavailable(roomId, checkIn, checkOut)) {
    return {
      ok: false,
      error: "Some of these nights are not available. Please choose different dates.",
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
  return serialize(normalizeAndDedupeReviews(reviews));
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
