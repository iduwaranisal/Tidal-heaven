"use client";

import { Sparkles } from "lucide-react";
import { GalleryItem, SiteSettings } from "./AdminTypes";
import ImageUploadButton from "./ImageUploadButton";
import GalleryManager from "./GalleryManager";
import { uploadImage, errorMessage } from "./uploadImage";
import { saveSettingsAction } from "@/app/actions/admin";
import { SITE_IMAGE_DEFAULTS, SiteImageField } from "@/data/property";

interface ImagesGalleryTabProps {
  settings: SiteSettings | null;
  setSettings: (s: SiteSettings) => void;
  gallery: GalleryItem[];
  setGallery: (g: GalleryItem[]) => void;
  onRefresh: () => Promise<void> | void;
  flash: (msg: string) => void;
}

export default function ImagesGalleryTab({
  settings,
  setSettings,
  gallery,
  setGallery,
  onRefresh,
  flash,
}: ImagesGalleryTabProps) {
  const updateSiteImage = async (field: SiteImageField, file: File) => {
    if (!settings) return;
    try {
      const updated = { ...settings, [field]: await uploadImage(file) };
      await saveSettingsAction(updated as unknown as Record<string, unknown>);
      setSettings(updated);
      flash("Image updated!");
    } catch (err) {
      flash(errorMessage(err));
    }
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
                ["logoImage", "Website Logo"],
                ["heroImage", "Hero Banner"],
                ["hostImage", "Host Profile"],
                ["aboutImage1", "About Entrance"],
                ["aboutImage2", "About Beach Sign"],
              ] as const
            ).map(([field, label]) => (
              <div
                key={field}
                className="rounded-2xl bg-[#FAF6F0] border border-[#E5D7C3] overflow-hidden"
              >
                <div className="relative h-36">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={settings[field] || SITE_IMAGE_DEFAULTS[field]}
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

      <GalleryManager
        gallery={gallery}
        setGallery={setGallery}
        onRefresh={onRefresh}
        flash={flash}
      />
    </div>
  );
}
