import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";

export async function GET() {
  try {
    await ensureSeeded();
    const db = await getDb();
    const reviews = await db
      .collection("reviews")
      .find({ status: { $ne: "pending" } })
      .sort({ order: 1, createdAt: -1 })
      .toArray();
    return NextResponse.json({ reviews });
  } catch (err) {
    console.error("GET /api/reviews error:", err);
    return NextResponse.json({ error: "Failed to load reviews" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureSeeded();
    const { name, location, rating, quote } = await req.json();

    if (!name || !quote) {
      return NextResponse.json(
        { error: "Name and review message are required." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const doc = {
      name: String(name).trim(),
      location: String(location || "Guest").trim(),
      rating: Math.min(5, Math.max(1, Number(rating || 5))),
      quote: String(quote).trim(),
      source: "guest",
      status: "pending",
      createdAt: new Date().toISOString(),
      order: -1,
    };

    await db.collection("reviews").insertOne(doc);
    return NextResponse.json(
      { ok: true, message: "Review submitted for host approval." },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/reviews error:", err);
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
  }
}
