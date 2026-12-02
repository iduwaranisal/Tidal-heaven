import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { hasOverlappingBooking } from "@/lib/availability";
import { sendBookingEmail } from "@/lib/mailer";
import { LONG_STAY_DISCOUNTS, USD_TO_LKR_RATE } from "@/data/property";

export async function POST(req: NextRequest) {
  try {
    await ensureSeeded();
    const body = await req.json();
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
    } = body;

    if (!roomId || !checkIn || !checkOut || !guestName || !guestPhone) {
      return NextResponse.json(
        { error: "Missing required booking fields." },
        { status: 400 }
      );
    }

    const start = new Date(`${checkIn}T00:00:00Z`);
    const end = new Date(`${checkOut}T00:00:00Z`);
    const nights = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    if (Number.isNaN(nights) || nights <= 0) {
      return NextResponse.json(
        { error: "Check-out date must be after check-in date." },
        { status: 400 }
      );
    }

    const overlap = await hasOverlappingBooking(roomId, checkIn, checkOut);
    if (overlap) {
      return NextResponse.json(
        {
          error:
            "Selected dates overlap with an existing booking. Please choose different dates.",
        },
        { status: 409 }
      );
    }

    const db = await getDb();
    const room = await db.collection("rooms").findOne({ id: roomId });
    if (!room) {
      return NextResponse.json({ error: "Room not found." }, { status: 404 });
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

    return NextResponse.json(
      { ok: true, bookingId: result.insertedId.toString(), booking: doc },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/bookings error:", err);
    return NextResponse.json({ error: "Failed to create booking." }, { status: 500 });
  }
}
