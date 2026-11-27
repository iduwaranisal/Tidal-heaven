"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Expand } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/property";

const CATEGORIES = ["All", "Bedrooms", "Living", "Kitchen", "Bathroom", "Exterior"];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  return (
    <section id="gallery" className="py-14 sm:py-20 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs uppercase tracking-[0.22em] text-[#B69156] font-semibold">
            Photo Gallery
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
            Inside the Apartment
          </h2>
          <p className="text-[#566970] mt-2 text-sm sm:text-base">
            Take a look at our Super King bedrooms, Coffee &amp; Bar Corner, kitchenette and 3-zone bathroom.
          </p>
        </div>

        {/* Category Filter Pills (scrollable on mobile) */}
        <div className="flex items-center justify-start sm:justify-center gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[#0D3B52] text-white shadow-sm"
                  : "bg-[#F5EFE4] text-[#3B5560] hover:bg-[#EFE4D2] border border-[#E6DAC4]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {filtered.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelectedImage({ src: item.src, title: item.title })}
              className="group relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-[#F4EBDC] shadow-xs hover:shadow-xl transition-all duration-300 text-left"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D3B52]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between">
                <div>
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#DFC89F] font-semibold block">
                    {item.category}
                  </span>
                  <h3 className="text-white font-semibold text-xs sm:text-base leading-tight">
                    {item.title}
                  </h3>
                </div>
                <span className="hidden sm:inline-flex p-2 rounded-full bg-white/20 backdrop-blur-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </button>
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
            className="relative max-w-4xl w-full bg-[#0D3B52] rounded-2xl overflow-hidden shadow-2xl"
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
                className="object-contain"
              />
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between text-white">
              <span className="font-serif-display text-lg sm:text-xl">
                {selectedImage.title}
              </span>
              <span className="text-[11px] text-[#DFC89F] uppercase tracking-wider">
                Tidal Haven
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
