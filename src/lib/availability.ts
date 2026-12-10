import { ObjectId } from "mongodb";
import { getDb } from "./db";
import { addDays, isDateKey } from "./dates";
import { getConflictingRoomIds } from "./roomConflicts";

/**
 * Two things make nights unavailable:
 * - `bookings`: nights from checkIn up to (not including) checkOut
 * - `blocks`:   admin closures, nights from startDate up to (not including) endDate
 */

export async function findOverlappingBookings(
  roomId: string,
  checkIn: string,
  checkOut: string,
  excludeBookingId?: string
) {
  const db = await getDb();
  const query: Record<string, unknown> = {
    roomId: { $in: getConflictingRoomIds(roomId) },
    status: { $ne: "cancelled" },
    checkIn: { $lt: checkOut },
    checkOut: { $gt: checkIn },
  };

  if (excludeBookingId && ObjectId.isValid(excludeBookingId)) {
    query._id = { $ne: new ObjectId(excludeBookingId) };
  }

  return db.collection("bookings").find(query).toArray();
}

export async function hasClosure(
  roomId: string,
  checkIn: string,
  checkOut: string
): Promise<boolean> {
  const db = await getDb();
  const closure = await db.collection("blocks").findOne({
    roomId: { $in: getConflictingRoomIds(roomId) },
    startDate: { $lt: checkOut },
    endDate: { $gt: checkIn },
  });
  return Boolean(closure);
}

/** True when any night in the range is booked or closed. */
export async function isRangeUnavailable(
  roomId: string,
  checkIn: string,
  checkOut: string,
  excludeBookingId?: string
): Promise<boolean> {
  const [bookings, closed] = await Promise.all([
    findOverlappingBookings(roomId, checkIn, checkOut, excludeBookingId),
    hasClosure(roomId, checkIn, checkOut),
  ]);
  return bookings.length > 0 || closed;
}

/** Every unavailable night for a room, from bookings and closures. */
export async function getBlockedDatesForRoom(roomId: string): Promise<string[]> {
  const db = await getDb();
  const conflictingRooms = getConflictingRoomIds(roomId);

  const [bookings, closures] = await Promise.all([
    db
      .collection("bookings")
      .find({ roomId: { $in: conflictingRooms }, status: { $ne: "cancelled" } })
      .project({ checkIn: 1, checkOut: 1 })
      .toArray(),
    db
      .collection("blocks")
      .find({ roomId: { $in: conflictingRooms } })
      .project({ startDate: 1, endDate: 1 })
      .toArray(),
  ]);

  const ranges = [
    ...bookings.map((b) => [b.checkIn, b.checkOut]),
    ...closures.map((c) => [c.startDate, c.endDate]),
  ];

  const blocked = new Set<string>();
  for (const [start, end] of ranges) {
    if (!isDateKey(start) || !isDateKey(end)) continue;
    for (let night = start; night < end; night = addDays(night, 1)) {
      blocked.add(night);
    }
  }

  return Array.from(blocked).sort();
}
