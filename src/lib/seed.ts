import { getDb } from "./db";
import {
  ROOMS,
  GALLERY_IMAGES,
  TOURISM_DESTINATIONS,
  GUEST_TESTIMONIALS,
  LONG_STAY_DISCOUNTS,
  USD_TO_LKR_RATE,
} from "@/data/property";

let seeded = false;

export async function ensureSeeded() {
  if (seeded) return;
  const db = await getDb();

  const roomsCol = db.collection("rooms");
  if ((await roomsCol.countDocuments()) === 0) {
    await roomsCol.insertMany(ROOMS.map((r) => ({ ...r })));
  }

  const settingsCol = db.collection("settings");
  if ((await settingsCol.countDocuments({ key: "site_settings" })) === 0) {
    await settingsCol.insertOne({
      key: "site_settings",
      usdToLkrRate: USD_TO_LKR_RATE,
      longStayDiscounts: LONG_STAY_DISCOUNTS,
      hostEmail: process.env.HOST_EMAIL || "",
      heroImage: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg",
      hostImage: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205784/tidal-heaven/host-chanaka.jpg",
      logoImage: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205788/tidal-heaven/logo.jpg",
      aboutImage1: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205782/tidal-heaven/exterior-entrance.jpg",
      aboutImage2: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205765/tidal-heaven/beach-sign.jpg",
      icalImports: {
        "two-bedroom-full-apartment": [],
        "superior-king-room-1": [],
        "superior-king-room-2": [],
      },
    });
  }

  const galleryCol = db.collection("gallery");
  if ((await galleryCol.countDocuments()) === 0) {
    await galleryCol.insertMany(
      GALLERY_IMAGES.map((g, idx) => ({ ...g, order: idx }))
    );
  }

  const destCol = db.collection("destinations");
  if ((await destCol.countDocuments()) === 0) {
    await destCol.insertMany(
      TOURISM_DESTINATIONS.map((d, idx) => ({ ...d, order: idx }))
    );
  }

  const reviewsCol = db.collection("reviews");
  if ((await reviewsCol.countDocuments()) === 0) {
    await reviewsCol.insertMany(
      GUEST_TESTIMONIALS.map((t, idx) => ({
        ...t,
        source: "seed",
        order: idx,
      }))
    );
  }

  seeded = true;
}
