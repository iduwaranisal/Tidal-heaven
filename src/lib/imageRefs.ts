import { Db } from "mongodb";
import { SITE_IMAGE_DEFAULTS, SiteImageField } from "@/data/property";
import { destroyUploadedImage } from "./cloudinary";

const SITE_IMAGE_LABELS: Record<SiteImageField, string> = {
  logoImage: "Website Logo",
  heroImage: "Hero Banner",
  hostImage: "Host Profile",
  aboutImage1: "About Entrance",
  aboutImage2: "About Beach Sign",
};

const SITE_IMAGE_FIELDS = Object.keys(SITE_IMAGE_LABELS) as SiteImageField[];

async function isImageReferenced(db: Db, url: string): Promise<boolean> {
  const matches = await Promise.all([
    db.collection("gallery").countDocuments({ src: url }),
    db.collection("rooms").countDocuments({ $or: [{ image: url }, { gallery: url }] }),
    db.collection("destinations").countDocuments({ image: url }),
    db.collection("settings").countDocuments({
      $or: SITE_IMAGE_FIELDS.map((field) => ({ [field]: url })),
    }),
  ]);
  return matches.some((count) => count > 0);
}

/** Call AFTER saving, with the URLs that were just replaced or removed. */
export async function deleteUnusedImages(db: Db, urls: unknown[]): Promise<void> {
  for (const url of new Set(urls)) {
    if (typeof url !== "string" || !url) continue;
    if (!(await isImageReferenced(db, url))) {
      await destroyUploadedImage(url);
    }
  }
}

/**
 * Points every other place that shows `oldUrl` at `newUrl`, so replacing a
 * photo keeps its assignments. Returns the names of the places updated.
 */
export async function repointImage(
  db: Db,
  oldUrl: string,
  newUrl: string
): Promise<string[]> {
  const updated: string[] = [];

  const rooms = await db
    .collection("rooms")
    .find({ $or: [{ image: oldUrl }, { gallery: oldUrl }] })
    .toArray();
  for (const room of rooms) {
    const changes: Record<string, unknown> = {};
    if (room.image === oldUrl) changes.image = newUrl;
    if (Array.isArray(room.gallery) && room.gallery.includes(oldUrl)) {
      changes.gallery = room.gallery.map((u: string) => (u === oldUrl ? newUrl : u));
    }
    await db.collection("rooms").updateOne({ _id: room._id }, { $set: changes });
    updated.push(`${room.name} photos`);
  }

  const destinations = await db
    .collection("destinations")
    .find({ image: oldUrl })
    .toArray();
  for (const destination of destinations) {
    await db
      .collection("destinations")
      .updateOne({ _id: destination._id }, { $set: { image: newUrl } });
    updated.push(destination.name);
  }

  const settings = await db.collection("settings").findOne({ key: "site_settings" });
  const changes: Partial<Record<SiteImageField, string>> = {};
  for (const field of SITE_IMAGE_FIELDS) {
    // An unset field is showing its default photo, which counts as assigned.
    if ((settings?.[field] || SITE_IMAGE_DEFAULTS[field]) === oldUrl) {
      changes[field] = newUrl;
      updated.push(SITE_IMAGE_LABELS[field]);
    }
  }
  if (Object.keys(changes).length > 0) {
    await db
      .collection("settings")
      .updateOne({ key: "site_settings" }, { $set: changes });
  }

  return updated;
}
