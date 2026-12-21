"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { X, Expand } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/property";
import ScrollReveal from "@/components/ScrollReveal";
import { getSiteDataAction } from "@/app/actions/public";

export default function GallerySection({
  initialImages,
}: {
  initialImages?: Array<{ src: string; title: string; category: string }>;
} = {}) {
  const [images, setImages] = useState(
    initialImages && initialImages.length > 0 ? initialImages : GALLERY_IMAGES
  );
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (initialImages && initialImages.length > 0) return;
    getSiteDataAction()
      .then((d) => {
        if (Array.isArray(d.gallery) && d.gallery.length > 0) {
          setImages(d.gallery);
        }
      })
      .catch(() => {});
  }, [initialImages]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(images.map((i) => i.category).filter(Boolean)));
    return ["All", ...cats];
  }, [images]);

  const filtered =
    activeCategory === "All"
      ? images
      : images.filter((img) => img.category === activeCategory);

  return (
    <section id="gallery" className="py-14 sm:py-20 bg-[#E9D7BC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs uppercase tracking-[0.22em] text-[#9E7334] font-semibold">
            Photo Gallery
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
            Inside the Apartment
          </h2>
          <p className="text-[#4E4337] mt-2 text-sm sm:text-base">
            Take a look at our Super King bedrooms, Coffee &amp; Bar Corner, kitchenette and 3-zone bathroom.
          </p>
        </ScrollReveal>

        {/* Category Filter Pills (scrollable on mobile) */}
        <div className="flex items-center justify-start sm:justify-center gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#0D3B52] text-white shadow-md scale-105"
                  : "bg-[#F8EFE0] text-[#3B2E22] hover:bg-[#F2E5D0] hover:-translate-y-0.5 border border-[#D6BE99]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {filtered.map((item, idx) => (
            <ScrollReveal key={item.src} variant="zoom-in" delay={(idx % 3) * 80}>
              <button
                type="button"
                onClick={() => setSelectedImage({ src: item.src, title: item.title })}
                className="group relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-[#DFCCA9] shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 text-left"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D3B52]/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
                <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between transition-transform duration-300 group-hover:-translate-y-0.5">
                  <div>
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#DFC89F] font-semibold block">
                      {item.category}
                    </span>
                    <h3 className="text-white font-semibold text-xs sm:text-base leading-tight">
                      {item.title}
                    </h3>
                  </div>
                  <span className="hidden sm:inline-flex p-2 rounded-full bg-white/20 backdrop-blur-xs text-white opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="animate-modal-in relative max-w-4xl w-full bg-[#0D3B52] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
              aria-label="Close image preview"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative w-full aspect-[4/3] bg-black">
              <Image
                src={selectedImage.src}
                alt={selectedImage.title}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
              />
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between text-white">
              <span className="font-serif-display text-lg sm:text-xl">
                {selectedImage.title}
              </span>
              <span className="text-[11px] text-[#DFC89F] uppercase tracking-wider">
                Tidal Heaven
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
