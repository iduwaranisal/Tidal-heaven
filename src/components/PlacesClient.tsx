"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ALL_DESTINATIONS,
  PROPERTY_INFO,
  USD_TO_LKR_RATE,
  formatLkr,
  DestinationItem,
} from "@/data/property";
import { getSiteDataAction } from "@/app/actions/public";

export default function PlacesClient({
  initialData,
}: {
  initialData: Awaited<ReturnType<typeof getSiteDataAction>>;
}) {
  const [destinations] = useState<DestinationItem[]>(
    Array.isArray(initialData?.destinations) && initialData.destinations.length > 0
      ? initialData.destinations
      : ALL_DESTINATIONS
  );
  const usdToLkrRate = initialData?.settings?.usdToLkrRate || USD_TO_LKR_RATE;
  const rooms: Array<{ priceUsd: number }> = Array.isArray(initialData?.rooms)
    ? initialData.rooms
    : [];
  const minPriceUsd =
    rooms.length > 0 ? Math.min(...rooms.map((r) => r.priceUsd)) : 30;
  return (
    <div className="min-h-screen flex flex-col bg-[#F2E5D0]">
      <Navbar initialLogo={initialData?.settings?.logoImage} />

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <Link
              href="/#destinations"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#156173] hover:text-[#0D3B52]"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to {PROPERTY_INFO.name} Home
            </Link>

            <div className="mt-4 max-w-2xl">
              <span className="text-xs uppercase tracking-[0.22em] text-[#B69156] font-semibold">
                Explore Mount Lavinia &amp; Beyond
              </span>
              <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
                All Places to Visit Around You
              </h1>
              <p className="text-[#566970] mt-2.5 text-sm sm:text-base leading-relaxed">
                From golden beaches 3 minutes away to Bellanwila Rajamaha
                Viharaya, wetland walks and coastal train rides. See everything
                nearby during your stay at {PROPERTY_INFO.name}.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {destinations.map((dest) => (
              <div
                key={dest.id}
                className="group bg-[#F8EFE0] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D6BE99] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D3B52]/85 via-[#0D3B52]/20 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <span className="text-[11px] uppercase tracking-widest text-[#DFC89F] font-semibold inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {dest.category} • {dest.distance}
                    </span>
                    <h2 className="font-serif-display text-2xl font-semibold mt-0.5">
                      {dest.name}
                    </h2>
                  </div>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-sm text-[#566970] leading-relaxed">
                    {dest.description}
                  </p>
                  {dest.highlights && dest.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {dest.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-[#F4EBDC] text-[#0D3B52] text-[11px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#0D3B52] text-white rounded-3xl p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold">
                Ready to explore Mount Lavinia?
              </h2>
              <p className="text-sm text-white/80 mt-1">
                Book your stay at {PROPERTY_INFO.name}, starting at ${minPriceUsd} USD (
                {formatLkr(minPriceUsd, usdToLkrRate)}) per night.
              </p>
            </div>
            <Link
              href="/booking"
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#B69156] hover:bg-[#a37f46] text-white font-semibold text-sm transition-colors"
            >
              Book Your Stay
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer
        initialLogo={initialData?.settings?.logoImage}
        initialInfo={initialData?.settings?.propertyInfo}
      />
    </div>
  );
}
