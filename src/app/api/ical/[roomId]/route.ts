import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { getConflictingRoomIds } from "@/lib/roomConflicts";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ roomId: string }> }
) {
  try {
    await ensureSeeded();
    const { roomId: file } = await context.params;

    if (!file.endsWith(".ics")) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const roomSlug = file.replace(/\.ics$/, "");
    const db = await getDb();

    const conflictingRooms = getConflictingRoomIds(roomSlug);
    const bookings = await db
      .collection("bookings")
      .find({
        roomId: { $in: conflictingRooms },
        status: { $ne: "cancelled" },
      })
      .toArray();

    // Closed dates are exported too, so other platforms stop selling them.
    const closures = await db
      .collection("blocks")
      .find({ roomId: { $in: conflictingRooms } })
      .toArray();

    const nowStamp =
      new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const ranges = [
      ...bookings
        .filter((b) => b.checkIn && b.checkOut)
        .map((b) => ({
          start: String(b.checkIn),
          end: String(b.checkOut),
          uid: b.externalUid || `booking-${b._id.toString()}@tidalheaven.lk`,
          summary: `Reserved - ${b.roomName || roomSlug}`,
        })),
      ...closures.map((c) => ({
        start: String(c.startDate),
        end: String(c.endDate),
        uid: `block-${c._id.toString()}@tidalheaven.lk`,
        summary: "Closed",
      })),
    ];

    const events = ranges
      .map(({ start, end, uid, summary }) => {
        const dtStart = start.replace(/-/g, "");
        const dtEnd = end.replace(/-/g, "");
        return [
          "BEGIN:VEVENT",
          `UID:${uid}`,
          `DTSTAMP:${nowStamp}`,
          `DTSTART;VALUE=DATE:${dtStart}`,
          `DTEND;VALUE=DATE:${dtEnd}`,
          `SUMMARY:${summary}`,
          "STATUS:CONFIRMED",
          "TRANSP:OPAQUE",
          "END:VEVENT",
        ].join("\r\n");
      })
      .join("\r\n");

    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Tidal Heaven//Booking Calendar//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      ...(events ? [events] : []),
      "END:VCALENDAR",
    ];

    return new NextResponse(icsLines.join("\r\n"), {
      status: 200,
      headers: {
        "Content-Type": "text/calendar; charset=utf-8",
        "Content-Disposition": `inline; filename="${file}"`,
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
    });
  } catch (err) {
    console.error("GET /api/ical/[roomId] error:", err);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
