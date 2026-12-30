import { unstable_cache } from "next/cache";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { SITE_IMAGE_DEFAULTS, sortRooms } from "@/data/property";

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
      rooms: sortRooms(rooms),
      settings: settings
        ? {
            usdToLkrRate: settings.usdToLkrRate,
            longStayDiscounts: settings.longStayDiscounts,
            heroImage: settings.heroImage || SITE_IMAGE_DEFAULTS.heroImage,
            hostImage: settings.hostImage || SITE_IMAGE_DEFAULTS.hostImage,
            logoImage: settings.logoImage || SITE_IMAGE_DEFAULTS.logoImage,
            aboutImage1: settings.aboutImage1 || SITE_IMAGE_DEFAULTS.aboutImage1,
            aboutImage2: settings.aboutImage2 || SITE_IMAGE_DEFAULTS.aboutImage2,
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
