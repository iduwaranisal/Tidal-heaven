import { v2 as cloudinary } from "cloudinary";

function ensureConfigured() {
  const raw = process.env.CLOUDINARY_URL;
  if (!raw) {
    throw new Error("CLOUDINARY_URL is not configured");
  }
  const parsed = new URL(raw);
  cloudinary.config({
    cloud_name: parsed.hostname,
    api_key: parsed.username,
    api_secret: parsed.password,
  });
}

export async function uploadBufferToCloudinary(
  buffer: Buffer,
  folder = "tidal-heaven/uploads"
): Promise<string> {
  ensureConfigured();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (err, result) => {
        if (err || !result) {
          reject(err || new Error("Cloudinary upload failed"));
          return;
        }
        resolve(result.secure_url);
      }
    );
    stream.end(buffer);
  });
}

export function extractCloudinaryPublicId(url: string): string | null {
  if (!url || !url.includes("res.cloudinary.com")) return null;
  const match = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-zA-Z0-9]+$/);
  return match ? match[1] : null;
}

export async function deleteFromCloudinaryByUrl(url: string): Promise<void> {
  const publicId = extractCloudinaryPublicId(url);
  if (!publicId) return;
  ensureConfigured();
  await cloudinary.uploader.destroy(publicId).catch(() => {});
}
