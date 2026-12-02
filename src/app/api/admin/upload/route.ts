import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getDb } from "@/lib/db";
import {
  uploadBufferToCloudinary,
  deleteFromCloudinaryByUrl,
} from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const title = (formData.get("title") as string) || "Tidal Heaven Photo";
    const category = (formData.get("category") as string) || "Gallery";
    const addToGallery = formData.get("addToGallery") !== "false";
    const oldSrc = (formData.get("oldSrc") as string) || "";

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const db = await getDb();
    if (addToGallery) {
      const count = await db.collection("gallery").countDocuments();
      if (count >= 30) {
        return NextResponse.json(
          { error: "Gallery limit reached (maximum 30 images)." },
          { status: 400 }
        );
      }
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const src = await uploadBufferToCloudinary(buffer, "tidal-heaven/uploads");

    if (oldSrc) {
      await deleteFromCloudinaryByUrl(oldSrc);
    }

    if (addToGallery) {
      const count = await db.collection("gallery").countDocuments();
      await db.collection("gallery").insertOne({
        src,
        title,
        category,
        order: count,
      });
    }

    return NextResponse.json({ ok: true, src });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Failed to upload file" }, { status: 500 });
  }
}
