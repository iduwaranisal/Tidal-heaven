"use client";

import { useState } from "react";
import { Image as ImageIcon, Trash2, Sparkles } from "lucide-react";
import { GalleryItem, SiteSettings, uploadSectionImage } from "./AdminTypes";
import ImageUploadButton from "./ImageUploadButton";

interface ImagesGalleryTabProps {
  settings: SiteSettings | null;
  setSettings: (s: SiteSettings) => void;
  gallery: GalleryItem[];
  onRefresh: () => void;
  flash: (msg: string) => void;
}

export default function ImagesGalleryTab({
  settings,
  setSettings,
  gallery,
  onRefresh,
  flash,
}: ImagesGalleryTabProps) {
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState("Bedrooms");

  const updateSiteImage = async (
    field: "heroImage" | "hostImage" | "logoImage" | "aboutImage1" | "aboutImage2",
    file: File
  ) => {
    if (!settings) return;
    const newSrc = await uploadSectionImage(file, settings[field]);
    if (newSrc) {
      const updated = { ...settings, [field]: newSrc };
      setSettings(updated);
      await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "settings", data: updated }),
      });
      flash("Image updated!");
    } else {
      flash("Error: Upload failed");
    }
  };

  const handleGalleryUpload = async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("title", uploadTitle || file.name.replace(/\.[^.]+$/, ""));
    fd.append("category", uploadCategory);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (res.ok) {
      flash("Image uploaded to gallery!");
      setUploadTitle("");
      onRefresh();
    } else {
      flash(`Error: ${data.error || "Upload failed"}`);
    }
  };

  const deleteGalleryItem = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this gallery image?")) return;
    await fetch(`/api/admin/content?type=gallery&id=${id}`, { method: "DELETE" });
    flash("Gallery image deleted!");
    onRefresh();
  };

  return (
    <div className="space-y-6">
      {settings && (
        <div className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#9E7334] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
                Site Section Images
              </h2>
              <p className="text-xs text-[#5B727D]">
                Click the upload icon on any card to replace its photo.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(
              [
                [
                  "logoImage",
                  "Website Logo",
                  "https://res.cloudinary.com/e45fjydn/image/upload/v1796205788/tidal-heaven/logo.jpg",
                ],
                [
                  "heroImage",
                  "Hero Banner",
                  "https://res.cloudinary.com/e45fjydn/image/upload/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg",
                ],
                [
                  "hostImage",
                  "Host Profile",
                  "https://res.cloudinary.com/e45fjydn/image/upload/v1796205784/tidal-heaven/host-chanaka.jpg",
                ],
                [
                  "aboutImage1",
                  "About Entrance",
                  "https://res.cloudinary.com/e45fjydn/image/upload/v1796205782/tidal-heaven/exterior-entrance.jpg",
                ],
                [
                  "aboutImage2",
                  "About Beach Sign",
                  "https://res.cloudinary.com/e45fjydn/image/upload/v1796205765/tidal-heaven/beach-sign.jpg",
                ],
              ] as const
            ).map(([field, label, fallback]) => (
              <div
                key={field}
                className="rounded-2xl bg-[#FAF6F0] border border-[#E5D7C3] overflow-hidden"
              >
                <div className="relative h-36">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={settings[field] || fallback}
                    alt={label}
                    className="w-full h-full object-cover"
                  />
                  <ImageUploadButton
                    variant="overlay"
                    title={`Upload ${label}`}
                    onFileSelect={(file) => updateSiteImage(field, file)}
                  />
                </div>
                <div className="px-3.5 py-2.5 text-xs font-semibold text-[#0D3B52]">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#9E7334] flex items-center justify-center">
              <ImageIcon className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
                Photo Gallery
              </h2>
              <p className="text-xs text-[#5B727D]">
                {gallery.length} / 30 images used
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Photo Title (optional)"
              value={uploadTitle}
              onChange={(e) => setUploadTitle(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-xs focus:outline-none focus:border-[#0D3B52]"
            />
            <input
              type="text"
              placeholder="Category"
              value={uploadCategory}
              onChange={(e) => setUploadCategory(e.target.value)}
              className="w-28 px-3 py-2 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-xs focus:outline-none focus:border-[#0D3B52]"
            />
            <ImageUploadButton
              variant="button"
              title="Upload photo to gallery"
              disabled={gallery.length >= 30}
              onFileSelect={handleGalleryUpload}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {gallery.map((g) => (
            <div
              key={g._id}
              className="bg-[#FAF6F0] border border-[#E5D7C3] rounded-2xl overflow-hidden group"
            >
              <div className="relative h-36">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.src}
                  alt={g.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => deleteGalleryItem(g._id)}
                  title="Delete image"
                  className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 hover:bg-red-600 text-red-600 hover:text-white shadow-sm flex items-center justify-center transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="p-3">
                <div className="text-xs font-semibold text-[#0D3B52] truncate">
                  {g.title}
                </div>
                <div className="text-[10px] font-medium text-[#9E7334]">
                  {g.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
