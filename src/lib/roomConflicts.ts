export const ROOM_IDS = [
  "two-bedroom-full-apartment",
  "superior-king-room-1",
  "superior-king-room-2",
] as const;

/**
 * Room conflict matrix (applies to bookings and to admin closures):
 * - The Full Apartment blocks the Full Apartment AND both individual rooms.
 * - Superior King Room 1 blocks Room 1 AND the Full Apartment (not Room 2).
 * - Superior King Room 2 blocks Room 2 AND the Full Apartment (not Room 1).
 */
export function getConflictingRoomIds(roomId: string): string[] {
  if (roomId === "two-bedroom-full-apartment") {
    return [...ROOM_IDS];
  }
  if (roomId === "superior-king-room-1") {
    return ["superior-king-room-1", "two-bedroom-full-apartment"];
  }
  if (roomId === "superior-king-room-2") {
    return ["superior-king-room-2", "two-bedroom-full-apartment"];
  }
  return [roomId];
}
