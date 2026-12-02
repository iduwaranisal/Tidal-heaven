import { getDb } from "./db";

/**
 * Room conflict matrix:
 * - Booking the Full Apartment blocks the Full Apartment AND both individual rooms.
 * - Booking Superior King Room 1 blocks Room 1 AND the Full Apartment (not Room 2).
 * - Booking Superior King Room 2 blocks Room 2 AND the Full Apartment (not Room 1).
 */
export function getConflictingRoomIds(roomId: string): string[] {
  if (roomId === "two-bedroom-full-apartment") {
    return [
      "two-bedroom-full-apartment",
      "superior-king-room-1",
      "superior-king-room-2",
    ];
  }
  if (roomId === "superior-king-room-1") {
    return ["superior-king-room-1", "two-bedroom-full-apartment"];
  }
  if (roomId === "superior-king-room-2") {
    return ["superior-king-room-2", "two-bedroom-full-apartment"];
  }
  return [roomId];
}

export async function hasOverlappingBooking(
  roomId: string,
  checkIn: string,
  checkOut: string,
  excludeBookingId?: string
): Promise<boolean> {
  const db = await getDb();
  const conflictingRooms = getConflictingRoomIds(roomId);

  const query: Record<string, unknown> = {
    roomId: { $in: conflictingRooms },
    status: { $ne: "cancelled" },
    checkIn: { $lt: checkOut },
    checkOut: { $gt: checkIn },
  };

  if (excludeBookingId) {
    const { ObjectId } = await import("mongodb");
    if (ObjectId.isValid(excludeBookingId)) {
      query._id = { $ne: new ObjectId(excludeBookingId) };
    }
  }

  const conflict = await db.collection("bookings").findOne(query);
  return Boolean(conflict);
}

export async function getBlockedDatesForRoom(roomId: string): Promise<string[]> {
  const db = await getDb();
  const conflictingRooms = getConflictingRoomIds(roomId);

  const bookings = await db
    .collection("bookings")
    .find({
      roomId: { $in: conflictingRooms },
      status: { $ne: "cancelled" },
    })
    .project({ checkIn: 1, checkOut: 1 })
    .toArray();

  const blocked = new Set<string>();
  for (const b of bookings) {
    const start = new Date(`${b.checkIn}T00:00:00Z`);
    const end = new Date(`${b.checkOut}T00:00:00Z`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) continue;

    for (let d = new Date(start); d < end; d.setUTCDate(d.getUTCDate() + 1)) {
      blocked.add(d.toISOString().slice(0, 10));
    }
  }

  return Array.from(blocked).sort();
}
