import { getUploadSignatureAction } from "@/app/actions/admin";

const MAX_BYTES = 10 * 1024 * 1024;

/**
 * Uploads a photo straight from the browser to Cloudinary and returns its URL.
 * Throws an Error with a message that can be shown to the admin.
 */
export async function uploadImage(file: File): Promise<string> {
  if (file.size > MAX_BYTES) {
    throw new Error("That photo is over 10 MB. Please resize it and try again.");
  }

  const isHeic = /\.(heic|heif)$/i.test(file.name) || /hei[cf]/i.test(file.type);
  const { url, fields } = await getUploadSignatureAction(isHeic);

  const body = new FormData();
  body.append("file", file);
  for (const [key, value] of Object.entries(fields)) {
    body.append(key, String(value));
  }

  const res = await fetch(url, { method: "POST", body });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.secure_url) {
    throw new Error(data?.error?.message || "Upload failed");
  }
  return data.secure_url as string;
}

export function errorMessage(err: unknown): string {
  return `Error: ${err instanceof Error ? err.message : "Upload failed"}`;
}
