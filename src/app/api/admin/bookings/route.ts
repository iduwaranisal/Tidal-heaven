import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { hasOverlappingBooking } from "@/lib/availability";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();
  const db = await getDb();
  const bookings = await db
    .collection("bookings")
    .find({})
    .sort({ checkIn: 1, createdAt: -1 })
    .toArray();
  return NextResponse.json({ bookings });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();
  const body = await req.json();
  const { roomId, checkIn, checkOut, guests, guestName, guestPhone, specialNotes } = body;

  if (!roomId || !checkIn || !checkOut || !guestName) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  const nights = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  if (Number.isNaN(nights) || nights <= 0) {
    return NextResponse.json({ error: "Invalid date range" }, { status: 400 });
  }

  const overlap = await hasOverlappingBooking(roomId, checkIn, checkOut);
  if (overlap) {
    return NextResponse.json(
      { error: "Dates overlap with an existing booking (including apartment/room conflicts)." },
      { status: 409 }
    );
  }

  const db = await getDb();
  const room = await db.collection("rooms").findOne({ id: roomId });
  const doc = {
    roomId,
    roomName: room?.name || roomId,
    checkIn,
    checkOut,
    nights,
    guests: Number(guests || 1),
    guestName,
    guestPhone: guestPhone || "",
    guestEmail: "",
    specialNotes: specialNotes || "",
    totalUsd: room ? Number(room.priceUsd) * nights : 0,
    totalLkr: 0,
    discountPercent: 0,
    source: "manual",
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  const result = await db.collection("bookings").insertOne(doc);
  return NextResponse.json({ ok: true, id: result.insertedId.toString(), booking: doc }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id, status } = await req.json();
  if (!id || !ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid booking ID" }, { status: 400 });
  }
  const db = await getDb();
  await db.collection("bookings").updateOne({ _id: new ObjectId(id) }, { $set: { status } });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = req.nextUrl.searchParams.get("id");
  if (!id || !ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid booking ID" }, { status: 400 });
  }
  const db = await getDb();
  await db.collection("bookings").deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ ok: true });
}
