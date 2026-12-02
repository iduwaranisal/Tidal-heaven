import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();
  const db = await getDb();
  const [rooms, settings, gallery, destinations, reviews] = await Promise.all([
    db.collection("rooms").find({}).toArray(),
    db.collection("settings").findOne({ key: "site_settings" }),
    db.collection("gallery").find({}).sort({ order: 1 }).toArray(),
    db.collection("destinations").find({}).sort({ order: 1 }).toArray(),
    db.collection("reviews").find({}).sort({ order: 1 }).toArray(),
  ]);

  return NextResponse.json({ rooms, settings, gallery, destinations, reviews });
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSeeded();
  const body = await req.json();
  const { type, data } = body;
  const db = await getDb();

  if (type === "settings") {
    const cleanData = { ...data };
    delete cleanData._id;
    await db
      .collection("settings")
      .updateOne({ key: "site_settings" }, { $set: cleanData }, { upsert: true });
    return NextResponse.json({ ok: true });
  }

  if (type === "room") {
    const { id, ...rest } = data;
    delete rest._id;
    await db.collection("rooms").updateOne({ id }, { $set: rest });
    return NextResponse.json({ ok: true });
  }

  if (type === "destination") {
    const { _id, ...rest } = data;
    if (_id && ObjectId.isValid(_id)) {
      await db
        .collection("destinations")
        .updateOne({ _id: new ObjectId(_id) }, { $set: rest });
    } else {
      await db.collection("destinations").insertOne(rest);
    }
    return NextResponse.json({ ok: true });
  }

  if (type === "sync_google_reviews") {
    const settings = await db.collection("settings").findOne({ key: "site_settings" });
    const placeId = settings?.googlePlaceId;
    const apiKey = settings?.googleApiKey;
    if (!placeId || !apiKey) {
      return NextResponse.json(
        { error: "Google Place ID and API Key must be saved in Settings first." },
        { status: 400 }
      );
    }

    const res = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
        placeId
      )}&fields=reviews,rating&key=${encodeURIComponent(apiKey)}`
    );
    const json = await res.json();
    const googleReviews = json?.result?.reviews || [];
    if (googleReviews.length > 0) {
      await db.collection("reviews").deleteMany({ source: "google" });
      await db.collection("reviews").insertMany(
        googleReviews.map(
          (
            r: {
              author_name: string;
              rating: number;
              text: string;
              relative_time_description?: string;
            },
            idx: number
          ) => ({
            name: r.author_name,
            location: r.relative_time_description || "Google Review",
            rating: r.rating || 5,
            quote: r.text,
            source: "google",
            order: idx,
          })
        )
      );
    }
    return NextResponse.json({ ok: true, count: googleReviews.length });
  }

  if (type === "approve_review") {
    const { id, status } = data;
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid review ID" }, { status: 400 });
    }
    await db
      .collection("reviews")
      .updateOne({ _id: new ObjectId(id) }, { $set: { status: status || "approved" } });
    return NextResponse.json({ ok: true });
  }

  if (type === "add_review") {
    const { name, location, rating, quote, source } = data;
    await db.collection("reviews").insertOne({
      name: String(name || "Google Guest").trim(),
      location: String(location || "Google Review").trim(),
      rating: Math.min(5, Math.max(1, Number(rating || 5))),
      quote: String(quote || "").trim(),
      source: source || "google",
      status: "approved",
      createdAt: new Date().toISOString(),
      order: -1,
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown update type" }, { status: 400 });
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const type = req.nextUrl.searchParams.get("type");
  const id = req.nextUrl.searchParams.get("id");
  if (!type || !id || !ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
  }
  const db = await getDb();
  const collectionMap: Record<string, string> = {
    gallery: "gallery",
    destination: "destinations",
    review: "reviews",
  };
  const col = collectionMap[type];
  if (!col) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }
  if (type === "gallery") {
    const item = await db.collection("gallery").findOne({ _id: new ObjectId(id) });
    if (item?.src && typeof item.src === "string") {
      const { deleteFromCloudinaryByUrl } = await import("@/lib/cloudinary");
      await deleteFromCloudinaryByUrl(item.src);
    }
  }
  await db.collection(col).deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ ok: true });
}
