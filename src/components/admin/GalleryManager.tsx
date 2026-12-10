"use client";

import { useState } from "react";
import {
  Image as ImageIcon,
  Trash2,
  ChevronLeft,
  ChevronRight,
  GripVertical,
} from "lucide-react";
import { GalleryItem } from "./AdminTypes";
import ImageUploadButton from "./ImageUploadButton";
import { uploadImage, errorMessage } from "./uploadImage";
import {
  addGalleryImageAction,
  replaceGalleryImageAction,
  reorderGalleryAction,
  deleteContentAction,
} from "@/app/actions/admin";

const MAX_IMAGES = 30;

interface GalleryManagerProps {
  gallery: GalleryItem[];
  setGallery: (g: GalleryItem[]) => void;
  onRefresh: () => Promise<void> | void;
  flash: (msg: string) => void;
}

export default function GalleryManager({
  gallery,
  setGallery,
  onRefresh,
  flash,
}: GalleryManagerProps) {
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState("Bedrooms");
  const [savingOrder, setSavingOrder] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [missing, setMissing] = useState<Set<string>>(new Set());

  // A photo that already failed before React attached onError is caught here.
  const checkLoaded = (src: string) => (img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0) markMissing(src);
  };
  const markMissing = (src: string) =>
    setMissing((prev) => (prev.has(src) ? prev : new Set(prev).add(src)));

  const handleUpload = async (file: File) => {
    try {
      const src = await uploadImage(file);
      const res = await addGalleryImageAction({
        src,
        title: uploadTitle || file.name.replace(/\.[^.]+$/, ""),
        category: uploadCategory,
      });
      if (!res.ok) {
        flash(`Error: ${res.error}`);
        return;
      }
      flash("Image uploaded to gallery!");
      setUploadTitle("");
      await onRefresh();
    } catch (err) {
      flash(errorMessage(err));
    }
  };

  const handleReplace = async (item: GalleryItem, file: File) => {
    try {
      const src = await uploadImage(file);
      const res = await replaceGalleryImageAction(item._id, src);
      if (!res.ok) {
        flash(`Error: ${res.error}`);
      } else {
        const also = res.alsoUpdated?.length
          ? ` Also updated: ${res.alsoUpdated.join(", ")}.`
          : "";
        flash(`"${item.title}" photo replaced.${also}`);
      }
      await onRefresh();
    } catch (err) {
      flash(errorMessage(err));
    }
  };

  const handleDelete = async (item: GalleryItem) => {
    if (!window.confirm(`Delete "${item.title}" from the gallery?`)) return;
    try {
      await deleteContentAction("gallery", item._id);
      flash("Gallery image deleted!");
    } catch {
      flash("Error: Delete failed");
    }
    await onRefresh();
  };

  const move = async (from: number, to: number) => {
    if (savingOrder || from === to || from < 0 || to < 0 || to >= gallery.length) return;
    const next = [...gallery];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);

    setGallery(next);
    setSavingOrder(true);
    try {
      const res = await reorderGalleryAction(next.map((g) => g._id));
      if (!res.ok) {
        flash(`Error: ${res.error}`);
        await onRefresh();
      } else {
        flash("Photo order saved");
      }
    } catch {
      flash("Error: Could not save the order");
      await onRefresh();
    } finally {
      setSavingOrder(false);
    }
  };

  const endDrag = () => {
    setDragId(null);
    setOverId(null);
  };

  const iconButton =
    "w-8 h-8 rounded-lg border border-[#DCCBB2] bg-white text-[#0D3B52] hover:bg-[#0D3B52] hover:text-white flex items-center justify-center transition-colors disabled:opacity-35 disabled:pointer-events-none";

  return (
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
              {gallery.length} / {MAX_IMAGES} images used
              {savingOrder ? " · Saving order..." : ""}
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
            disabled={gallery.length >= MAX_IMAGES}
            onFileSelect={handleUpload}
          />
        </div>
      </div>

      <p className="text-xs text-[#5B727D]">
        Drag a photo, or use the arrows, to change the order shown on the website.
        Replacing a photo keeps its title, category and position. If the same
        photo is also a room cover, banner or destination image, it changes there
        too.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
        {gallery.map((g, idx) => (
          <div
            key={g._id}
            data-testid="gallery-card"
            draggable={!savingOrder}
            onDragStart={(e) => {
              setDragId(g._id);
              e.dataTransfer.effectAllowed = "move";
              // Firefox only starts a drag when data is set.
              e.dataTransfer.setData("text/plain", g._id);
            }}
            onDragOver={(e) => {
              if (!dragId) return;
              e.preventDefault();
              setOverId(g._id);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragId) {
                move(
                  gallery.findIndex((x) => x._id === dragId),
                  idx
                );
              }
              endDrag();
            }}
            onDragEnd={endDrag}
            className={`bg-[#FAF6F0] border rounded-2xl overflow-hidden cursor-move transition-all ${
              overId === g._id && dragId !== g._id
                ? "border-[#0D3B52] ring-2 ring-[#0D3B52]/30"
                : "border-[#E5D7C3]"
            } ${dragId === g._id ? "opacity-40" : ""}`}
          >
            <div className="relative h-36">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={g.src}
                ref={checkLoaded(g.src)}
                src={g.src}
                alt={g.title}
                draggable={false}
                onError={() => markMissing(g.src)}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2 left-2 inline-flex items-center gap-0.5 rounded-full bg-white/90 pl-1 pr-2 py-0.5 text-[11px] font-bold text-[#0D3B52]">
                <GripVertical className="w-3 h-3" />
                {idx + 1}
              </span>
              {missing.has(g.src) && (
                <span className="absolute inset-x-2 bottom-2 rounded-lg bg-red-600 px-2 py-1 text-center text-[11px] font-semibold text-white">
                  File missing: replace this photo
                </span>
              )}
            </div>
            <div className="p-3 space-y-2">
              <div>
                <div className="text-xs font-semibold text-[#0D3B52] truncate">
                  {g.title}
                </div>
                <div className="text-[10px] font-medium text-[#9E7334]">{g.category}</div>
              </div>
              <div className="flex items-center justify-between gap-1">
                <button
                  type="button"
                  title="Move earlier"
                  aria-label={`Move ${g.title} earlier`}
                  disabled={savingOrder || idx === 0}
                  onClick={() => move(idx, idx - 1)}
                  className={iconButton}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  title="Move later"
                  aria-label={`Move ${g.title} later`}
                  disabled={savingOrder || idx === gallery.length - 1}
                  onClick={() => move(idx, idx + 1)}
                  className={iconButton}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <ImageUploadButton
                  variant="compact"
                  title={`Replace the photo for ${g.title}`}
                  onFileSelect={(file) => handleReplace(g, file)}
                />
                <button
                  type="button"
                  title="Delete image"
                  aria-label={`Delete ${g.title}`}
                  onClick={() => handleDelete(g)}
                  className="w-8 h-8 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
