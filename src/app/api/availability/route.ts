import { NextRequest, NextResponse } from "next/server";
import { ensureSeeded } from "@/lib/seed";
import { getBlockedDatesForRoom } from "@/lib/availability";

export async function GET(req: NextRequest) {
  try {
    await ensureSeeded();
    const roomId = req.nextUrl.searchParams.get("roomId") || "two-bedroom-full-apartment";
    const blockedDates = await getBlockedDatesForRoom(roomId);
    return NextResponse.json({ roomId, blockedDates });
  } catch (err) {
    console.error("GET /api/availability error:", err);
    return NextResponse.json({ error: "Failed to load availability" }, { status: 500 });
  }
}
