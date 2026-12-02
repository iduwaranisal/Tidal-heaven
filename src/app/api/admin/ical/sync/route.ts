import { NextResponse } from "next/server";
import ical from "node-ical";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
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

  return NextResponse.json({ ok: true, summary });
}
