import { v2 as cloudinary } from "cloudinary";

/** Admin uploads live here. Only files in this folder are ever deleted. */
const UPLOAD_FOLDER = "tidal-heaven/uploads";

function ensureConfigured() {
  const raw = process.env.CLOUDINARY_URL;
  if (!raw) {
    throw new Error("CLOUDINARY_URL is not configured");
  }
  const parsed = new URL(raw);
  const config = {
    cloud_name: parsed.hostname,
    api_key: parsed.username,
    api_secret: parsed.password,
  };
  cloudinary.config(config);
  return config;
}

/**
 * Signs a direct browser-to-Cloudinary upload. Photos never pass through our
 * server, so they are not limited by the Server Action body size.
 */
export function createUploadSignature(convertToJpg: boolean) {
  const config = ensureConfigured();
  const params: Record<string, string | number> = {
    folder: UPLOAD_FOLDER,
    timestamp: Math.round(Date.now() / 1000),
  };
  // HEIC (iPhone) photos cannot be shown by most browsers.
  if (convertToJpg) params.format = "jpg";

  return {
    url: `https://api.cloudinary.com/v1_1/${config.cloud_name}/image/upload`,
    fields: {
      ...params,
      api_key: config.api_key,
      signature: cloudinary.utils.api_sign_request(params, config.api_secret),
    },
  };
}

/** The public ID if the URL is an untransformed admin upload on our account. */
function uploadedPublicId(url: string): string | null {
  const { cloud_name } = ensureConfigured();
  const prefix = `https://res.cloudinary.com/${cloud_name}/image/upload/`;
  if (!url.startsWith(prefix)) return null;
  const match = url
    .slice(prefix.length)
    .match(/^(?:v\d+\/)?(tidal-heaven\/uploads\/[\w-]+)\.[a-zA-Z0-9]+$/);
  return match ? match[1] : null;
}

export function isUploadedImageUrl(url: unknown): url is string {
  return typeof url === "string" && uploadedPublicId(url) !== null;
}

/** Deletes an admin upload. Seed photos outside the upload folder are kept. */
export async function destroyUploadedImage(url: string): Promise<void> {
  const publicId = uploadedPublicId(url);
  if (!publicId) return;
  await cloudinary.uploader.destroy(publicId).catch(() => {});
}
