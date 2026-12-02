import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";

export async function GET(req: NextRequest) {
  try {
    await ensureSeeded();
    const db = await getDb();

    const [rooms, settings, gallery, destinations, reviews] = await Promise.all([
      db.collection("rooms").find({}).toArray(),
      db.collection("settings").findOne({ key: "site_settings" }),
      db.collection("gallery").find({}).sort({ order: 1 }).toArray(),
      db.collection("destinations").find({}).sort({ order: 1 }).toArray(),
      db.collection("reviews").find({}).sort({ order: 1 }).toArray(),
    ]);

    const countryHeader =
      req.headers.get("x-vercel-ip-country") ||
      req.headers.get("cf-ipcountry") ||
      "";
    const detectedCurrency = countryHeader.toUpperCase() === "LK" ? "LKR" : "USD";

    return NextResponse.json(
      {
        rooms,
        settings: settings
          ? {
              usdToLkrRate: settings.usdToLkrRate,
              longStayDiscounts: settings.longStayDiscounts,
              heroImage: settings.heroImage || "https://res.cloudinary.com/e45fjydn/image/upload/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg",
              hostImage: settings.hostImage || "https://res.cloudinary.com/e45fjydn/image/upload/v1796205784/tidal-heaven/host-chanaka.jpg",
              logoImage: settings.logoImage || "https://res.cloudinary.com/e45fjydn/image/upload/v1796205788/tidal-heaven/logo.jpg",
              aboutImage1: settings.aboutImage1 || "https://res.cloudinary.com/e45fjydn/image/upload/v1796205782/tidal-heaven/exterior-entrance.jpg",
              aboutImage2: settings.aboutImage2 || "https://res.cloudinary.com/e45fjydn/image/upload/v1796205765/tidal-heaven/beach-sign.jpg",
            }
          : null,
        gallery,
        destinations,
        reviews,
        detectedCountry: countryHeader || "US",
        detectedCurrency,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (err) {
    console.error("GET /api/site-data error:", err);
    return NextResponse.json({ error: "Failed to load site data" }, { status: 500 });
  }
}
