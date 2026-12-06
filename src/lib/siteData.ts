import { unstable_cache } from "next/cache";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function serialize(doc: unknown): any {
  return JSON.parse(JSON.stringify(doc));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function normalizeAndDedupeReviews(rawReviews: any[]) {
  const seen = new Set<string>();
  const result = [];
  for (const r of rawReviews) {
    const quote = String(r.quote || "").trim();
    if (!quote || seen.has(quote)) continue;
    seen.add(quote);
    result.push({
      ...r,
      name: r.name || r.author || "Guest",
      location: r.location || r.origin || "",
      rating: Number(r.rating || 5),
    });
  }
  return result;
}

export const getCachedSiteData = unstable_cache(
  async () => {
    await ensureSeeded();
    const db = await getDb();

    const [rooms, settings, gallery, destinations, reviews] = await Promise.all([
      db.collection("rooms").find({}).toArray(),
      db.collection("settings").findOne({ key: "site_settings" }),
      db.collection("gallery").find({}).sort({ order: 1 }).toArray(),
      db.collection("destinations").find({}).sort({ order: 1 }).toArray(),
      db
        .collection("reviews")
        .find({ status: { $ne: "pending" } })
        .sort({ order: 1 })
        .toArray(),
    ]);

    return serialize({
      rooms,
      settings: settings
        ? {
            usdToLkrRate: settings.usdToLkrRate,
            longStayDiscounts: settings.longStayDiscounts,
            heroImage:
              settings.heroImage ||
              "https://res.cloudinary.com/e45fjydn/image/upload/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg",
            hostImage:
              settings.hostImage ||
              "https://res.cloudinary.com/e45fjydn/image/upload/v1796205784/tidal-heaven/host-chanaka.jpg",
            logoImage:
              settings.logoImage ||
              "https://res.cloudinary.com/e45fjydn/image/upload/v1796205788/tidal-heaven/logo.jpg",
            aboutImage1:
              settings.aboutImage1 ||
              "https://res.cloudinary.com/e45fjydn/image/upload/v1796205782/tidal-heaven/exterior-entrance.jpg",
            aboutImage2:
              settings.aboutImage2 ||
              "https://res.cloudinary.com/e45fjydn/image/upload/v1796205765/tidal-heaven/beach-sign.jpg",
            propertyInfo: settings.propertyInfo || null,
            faqs: settings.faqs || null,
          }
        : null,
      gallery,
      destinations,
      reviews: normalizeAndDedupeReviews(reviews),
      detectedCountry: "US",
      detectedCurrency: "USD",
    });
  },
  ["site-data"],
  {
    tags: ["site-data"],
    revalidate: 300,
  }
);
