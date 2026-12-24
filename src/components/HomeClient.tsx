"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Wifi,
  Laptop,
  Snowflake,
  Flame,
  Car,
  Clock,
  BedDouble,
  Users,
  Check,
  ArrowRight,
  Phone,
  MessageCircle,
  Navigation,
  ShoppingBag,
  Coffee,
  Train,
  AlertCircle,
  CalendarCheck,
  ShieldCheck,
  Bath,
  Home,
  Globe,
  UserCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GallerySection from "@/components/GallerySection";
import FaqAccordion from "@/components/FaqAccordion";
import CoastalWaveDivider from "@/components/CoastalWaveDivider";
import ScrollReveal from "@/components/ScrollReveal";
import GuestStoriesSection from "@/components/GuestStoriesSection";
import { getSiteDataAction } from "@/app/actions/public";
import {
  PROPERTY_INFO,
  ROOMS,
  SHARED_BATHROOM_NOTE,
  STEP_OUT_CONVENIENCES,
  TOURISM_DESTINATIONS,
  LONG_STAY_DISCOUNTS,
  USD_TO_LKR_RATE,
  formatLkr,
  formatDiscountScope,
  type LongStayDiscountTier,
  RoomOption,
  DestinationItem,
} from "@/data/property";

export default function HomeClient({
  initialData,
}: {
  initialData: Awaited<ReturnType<typeof getSiteDataAction>>;
}) {
  const [rooms] = useState<RoomOption[]>(
    Array.isArray(initialData?.rooms) && initialData.rooms.length > 0
      ? initialData.rooms
      : ROOMS
  );
  const [destinations] = useState<DestinationItem[]>(
    Array.isArray(initialData?.destinations) && initialData.destinations.length > 0
      ? initialData.destinations
      : TOURISM_DESTINATIONS
  );
  const [discounts] = useState<LongStayDiscountTier[]>(
    initialData?.settings?.longStayDiscounts || LONG_STAY_DISCOUNTS
  );
  const [usdToLkrRate] = useState(
    initialData?.settings?.usdToLkrRate || USD_TO_LKR_RATE
  );
  const [heroImage] = useState(
    initialData?.settings?.heroImage ||
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg"
  );
  const [hostImage] = useState(
    initialData?.settings?.hostImage || PROPERTY_INFO.hostImage
  );
  const [aboutImage1] = useState(
    initialData?.settings?.aboutImage1 ||
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205782/tidal-heaven/exterior-entrance.jpg"
  );
  const [aboutImage2] = useState(
    initialData?.settings?.aboutImage2 ||
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205765/tidal-heaven/beach-sign.jpg"
  );
  const [info] = useState(
    initialData?.settings?.propertyInfo || {
      name: PROPERTY_INFO.name,
      subtitle: PROPERTY_INFO.subtitle,
      tagline: PROPERTY_INFO.tagline,
      shortAddress: PROPERTY_INFO.shortAddress,
      address: PROPERTY_INFO.address,
      heroDescription:
        "A warm, quiet coastal home just a 3 minute walk from Mount Lavinia Beach. Wake up to soft sea breezes, cosy rooms and golden sunsets by the shore.",
      hostName: PROPERTY_INFO.hostName,
      hostBio: PROPERTY_INFO.hostBio,
      hostLanguages: PROPERTY_INFO.hostLanguages,
      hostBackground: PROPERTY_INFO.hostBackground,
      phone1: PROPERTY_INFO.phones[0].display,
      phone2: PROPERTY_INFO.phones[1]?.display || "",
      wifiName: PROPERTY_INFO.wifiName,
      checkOutTime: PROPERTY_INFO.checkOutTime,
    }
  );

  const toLkr = (usd: number) => formatLkr(usd, usdToLkrRate);
  const minPriceUsd =
    rooms.length > 0 ? Math.min(...rooms.map((r) => r.priceUsd)) : 30;

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F2E5D0]">
      <Navbar initialLogo={initialData?.settings?.logoImage} />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative z-10 min-h-[82vh] sm:min-h-[88vh] flex items-center overflow-hidden bg-[#0D3B52] pb-16 sm:pb-24">
          <Image
            src={heroImage}
            alt="Mount Lavinia Beach near Tidal Heaven"
            fill
            priority
            sizes="100vw"
            className="object-cover z-0 scale-105 transition-transform duration-[2000ms]"
          />
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#082230]/40 via-[#082230]/20 to-[#082230]/45" />

          {/* Lightweight drifting coastal sunlight motes */}
          <div
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
            aria-hidden="true"
          >
            <span className="absolute top-[22%] left-[14%] w-1.5 h-1.5 rounded-full bg-[#DFC89F]/70 animate-float-mote" />
            <span
              className="absolute top-[36%] right-[18%] w-2 h-2 rounded-full bg-[#DFC89F]/60 animate-float-mote"
              style={{ animationDelay: "1.8s", animationDuration: "9.5s" }}
            />
            <span
              className="absolute bottom-[30%] left-[26%] w-1 h-1 rounded-full bg-[#F8EFE0]/70 animate-float-mote"
              style={{ animationDelay: "3.2s", animationDuration: "7.5s" }}
            />
            <span
              className="absolute bottom-[26%] right-[28%] w-1.5 h-1.5 rounded-full bg-[#DFC89F]/65 animate-float-mote"
              style={{ animationDelay: "0.9s", animationDuration: "10.5s" }}
            />
          </div>

          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 w-full">
            <div className="max-w-3xl mx-auto text-center">
              {/* Line 1: Address */}
              <div
                className="animate-hero-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D3B52]/70 backdrop-blur-md border border-[#DFC89F]/50 text-[#FFF5E1] text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-sm"
                style={{ animationDelay: "60ms" }}
              >
                <MapPin className="w-3.5 h-3.5 text-[#DFC89F] shrink-0" />
                {info.shortAddress}
              </div>

              {/* Line 2: Brand Name */}
              <h1
                className="animate-hero-up font-serif-display text-5xl sm:text-7xl lg:text-8xl font-semibold text-white leading-[1.02] tracking-tight drop-shadow-[0_4px_20px_rgba(8,34,48,0.85)]"
                style={{ animationDelay: "160ms" }}
              >
                {info.name}
              </h1>

              {/* Line 3: Tagline */}
              <p
                className="animate-hero-up mt-3 sm:mt-4 font-serif-display text-xl sm:text-3xl text-[#FFF5E1] italic tracking-wide drop-shadow-[0_2px_12px_rgba(8,34,48,0.9)]"
                style={{ animationDelay: "260ms" }}
              >
                {info.tagline}
              </p>

              <p
                className="animate-hero-up mt-4 sm:mt-5 text-sm sm:text-base font-semibold sm:font-medium text-white max-w-xl mx-auto leading-relaxed bg-[#082230]/45 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-none px-3.5 py-2.5 sm:p-0 rounded-xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
                style={{ animationDelay: "360ms" }}
              >
                {info.heroDescription}
              </p>

              <div
                className="animate-hero-up mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
                style={{ animationDelay: "460ms" }}
              >
                <Link
                  href="/booking"
                  className="btn-coastal-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 rounded-xl bg-[#B69156] hover:bg-[#a37f46] hover:-translate-y-0.5 text-white font-semibold text-sm sm:text-base shadow-lg shadow-black/30 transition-all duration-300"
                >
                  Book Your Stay
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#rooms"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 rounded-xl bg-[#0D3B52]/70 hover:bg-[#0D3B52]/90 hover:-translate-y-0.5 backdrop-blur-md border border-[#DFC89F]/45 text-white font-semibold text-sm sm:text-base shadow-md transition-all duration-300"
                >
                  View Rooms &amp; Rates
                </Link>
              </div>
            </div>

            {/* Quick Highlights Strip */}
            <div
              className="animate-hero-up mt-10 sm:mt-14 max-w-4xl mx-auto bg-[#0D3B52]/75 backdrop-blur-md border border-[#DFC89F]/35 rounded-2xl p-3.5 sm:p-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-white shadow-xl"
              style={{ animationDelay: "580ms" }}
            >
              <div className="flex items-center gap-2.5 sm:gap-3 p-1.5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#B69156]/30 text-[#DFC89F] shrink-0">
                  <Navigation className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-white/75 truncate">Beach</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    3 Min Walk
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3 p-1.5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#B69156]/30 text-[#DFC89F] shrink-0">
                  <Wifi className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-white/75 truncate">Wi-Fi</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    SLT Fiber 5G
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3 p-1.5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#B69156]/30 text-[#DFC89F] shrink-0">
                  <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-white/75 truncate">Food &amp; Shop</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    Next Door
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3 p-1.5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#B69156]/30 text-[#DFC89F] shrink-0">
                  <Car className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-white/75 truncate">Parking</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    Free On-Site
                  </p>
                </div>
              </div>
            </div>
          </div>

          <CoastalWaveDivider />
        </section>

        {/* ROOMS & SUITES SECTION */}
        <section id="rooms" className="py-14 sm:py-20 bg-[#F2E5D0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
              <span className="text-xs uppercase tracking-[0.22em] text-[#9E7334] font-semibold">
                Your Stay
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
                Choose Your Stay Option
              </h2>
              <p className="text-[#4E4337] mt-2 text-sm sm:text-base">
                Book the 2 Bedroom Full Apartment exclusively for up to 4 guests
                or reserve Superior King Room 1 or 2 individually.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
              {rooms.map((room, idx) => (
                <ScrollReveal key={room.id} delay={idx * 110} className="flex">
                  <div className="coastal-card-hover bg-[#F8EFE0] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D6BE99] shadow-xs flex flex-col w-full">
                    <div className="relative h-60 sm:h-64 w-full overflow-hidden">
                      <Image
                        src={room.image}
                        alt={`${room.name} at Tidal Heaven Mount Lavinia`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-full bg-[#0D3B52]/90 backdrop-blur-xs text-white text-xs font-semibold flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#DFC89F]" />
                        Up to {room.maxGuests} Guests
                      </div>
                      <div className="absolute top-3.5 right-3.5 px-3.5 py-1.5 rounded-full bg-[#B69156] text-white text-sm font-bold shadow-md text-right leading-tight">
                        <div>
                          ${room.priceUsd}{" "}
                          <span className="text-[11px] font-normal text-white/90">
                            / night
                          </span>
                        </div>
                        <div className="text-[10px] font-medium text-[#FFF5E1]">
                          {toLkr(room.priceUsd)}
                        </div>
                      </div>
                    </div>

                    <div className="p-5 sm:p-7 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#E9D7BC] text-[#8C6B37] text-[11px] font-semibold uppercase tracking-wider">
                          {room.accessLabel}
                        </span>
                      </div>

                      <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0D3B52] mt-2.5">
                        {room.name}
                      </h3>
                      <p className="text-[11px] uppercase tracking-wider text-[#9E7334] font-semibold mt-1">
                        {room.sizeNote}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {room.beds.map((bed, bIdx) => (
                          <span
                            key={`${room.id}-bed-${bIdx}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFE2CC] text-[#0D3B52] text-xs font-semibold border border-[#D6BE99]"
                          >
                            <BedDouble className="w-4 h-4 text-[#9E7334] shrink-0" />
                            {bed}
                          </span>
                        ))}
                      </div>

                      <p className="mt-3.5 text-sm text-[#4E4337] leading-relaxed">
                        {room.description}
                      </p>

                      <ul className="mt-5 space-y-2 text-xs sm:text-sm text-[#2A4A58] flex-1">
                        {room.highlights.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#9E7334] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 pt-5 border-t border-[#E2CEAD] flex items-center justify-between gap-3">
                        <div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-xl font-bold text-[#0D3B52]">
                              ${room.priceUsd}
                            </span>
                            <span className="text-xs text-[#4E4337]"> / night</span>
                          </div>
                          <span className="text-xs font-semibold text-[#9E7334]">
                            {toLkr(room.priceUsd)} / night
                          </span>
                        </div>
                        <Link
                          href={`/booking?room=${room.id}`}
                          className="btn-coastal-shine inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white text-sm font-semibold transition-all duration-300 shadow-sm group"
                        >
                          Book Now
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Long-Stay Discounts */}
            <ScrollReveal delay={120}>
              <div className="mt-8 rounded-2xl bg-[#0D3B52] text-white p-5 sm:p-6 shadow-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#DFC89F] font-semibold">
                    Extended Stay Concession Rates
                  </span>
                  <h3 className="font-serif-display text-2xl font-semibold mt-0.5">
                    Staying 7+ nights, 10+ nights, or a month?
                  </h3>
                  <p className="text-xs sm:text-sm text-[#DCE9EE] mt-1">
                    {discounts.every(
                      (tier) =>
                        !tier.roomIds ||
                        tier.roomIds.length === 0 ||
                        tier.roomIds.length === rooms.length
                    )
                      ? "Enjoy automatic long-stay discounts on all rooms and the full apartment."
                      : "Enjoy automatic long-stay discounts on selected rooms and apartment options."}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {[...discounts].reverse().map((tier) => (
                    <div
                      key={tier.minNights}
                      className="px-3.5 py-2 rounded-xl bg-white/10 border border-[#DFC89F]/35 text-xs sm:text-sm"
                    >
                      <div>
                        <span className="font-bold text-[#DFC89F]">{tier.percent}% OFF</span>{" "}
                        <span className="text-white/90">{tier.minNights}+ nights</span>
                      </div>
                      <div className="text-[10px] text-[#DCE9EE]/80 mt-0.5">
                        {formatDiscountScope(tier, rooms)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* 3-Zone Shared Bathroom Highlight */}
            <ScrollReveal delay={150}>
              <div className="mt-8 bg-[#E9D7BC] border border-[#DFC89F] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 max-w-4xl mx-auto shadow-xs">
                <div className="w-11 h-11 rounded-xl bg-[#0D3B52] text-[#DFC89F] flex items-center justify-center shrink-0">
                  <Bath className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
                    3 Separate Bathroom Spaces
                  </h3>
                  <p className="text-sm text-[#495B63] mt-0.5 leading-relaxed">
                    {SHARED_BATHROOM_NOTE}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* STEP-OUT CONVENIENCE */}
        <section className="py-14 sm:py-20 bg-[#F8EFE0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            <ScrollReveal variant="fade-left" className="lg:col-span-6 space-y-5">
              <span className="text-xs uppercase tracking-[0.22em] text-[#9E7334] font-semibold">
                Right Outside
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] leading-tight">
                Everything at Your Doorstep
              </h2>
              <p className="text-[#4E4337] text-sm sm:text-base leading-relaxed">
                Quiet coastal comfort inside with a café, bakery, restaurant and
                supermarket just steps outside.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {STEP_OUT_CONVENIENCES.map((item) => (
                  <div
                    key={item.title}
                    className="coastal-card-hover p-4 rounded-2xl bg-[#F2E5D0] border border-[#D6BE99]"
                  >
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#9E7334]">
                      {item.distance}
                    </span>
                    <h3 className="font-semibold text-[#0D3B52] mt-1 text-sm sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#4E4337] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/booking"
                  className="btn-coastal-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] hover:-translate-y-0.5 text-white font-semibold text-sm transition-all duration-300 group"
                >
                  Check Available Dates
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal
              variant="fade-right"
              delay={120}
              className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4 items-center"
            >
              <div className="relative h-56 sm:h-96 rounded-2xl sm:rounded-3xl overflow-hidden shadow-md sm:translate-y-4 group">
                <Image
                  src={aboutImage1}
                  alt="Tidal Heaven Entrance"
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative h-64 sm:h-[26rem] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg sm:-translate-y-4 group">
                <Image
                  src={aboutImage2}
                  alt="Happiness is Barefoot on the Beach"
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* NEARBY TOURISM DESTINATIONS */}
        <section id="destinations" className="py-14 sm:py-20 bg-[#E9D7BC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
              <span className="text-xs uppercase tracking-[0.22em] text-[#9E7334] font-semibold">
                Explore Nearby
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
                Places to Visit Around You
              </h2>
              <p className="text-[#4E4337] mt-2 text-sm sm:text-base">
                Golden beaches, oceanfront dining, nature parks and scenic
                coastal train rides are all close by.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
              {destinations.slice(0, 3).map((dest, idx) => (
                <ScrollReveal
                  key={dest.id}
                  delay={(idx % 3) * 100}
                  className="flex"
                >
                  <div className="coastal-card-hover group bg-[#F8EFE0] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D6BE99] shadow-xs flex flex-col w-full">
                    <div className="relative h-52 sm:h-56 overflow-hidden">
                      <Image
                        src={dest.image}
                        alt={`${dest.name} near Tidal Heaven Mount Lavinia`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D3B52]/85 via-[#0D3B52]/20 to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4 text-white transition-transform duration-300 group-hover:-translate-y-0.5">
                        <span className="text-[11px] uppercase tracking-widest text-[#DFC89F] font-semibold">
                          {dest.category} • {dest.distance}
                        </span>
                        <h3 className="font-serif-display text-2xl font-semibold mt-0.5">
                          {dest.name}
                        </h3>
                      </div>
                    </div>
                    <div className="p-5 text-sm text-[#4E4337] leading-relaxed flex-1">
                      {dest.description}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={150} className="mt-10 text-center">
              <Link
                href="/places"
                className="btn-coastal-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] hover:-translate-y-0.5 text-white font-semibold text-sm transition-all duration-300 shadow-sm group"
              >
                See All Places to Visit
                <ArrowRight className="w-4 h-4 text-[#DFC89F] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <GallerySection initialImages={initialData?.gallery} />

        {/* QUICK GUEST GUIDE */}
        <section id="guest-guide" className="py-14 sm:py-20 bg-[#F2E5D0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
              <span className="text-xs uppercase tracking-[0.22em] text-[#9E7334] font-semibold">
                Guest Guide
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
                Good to Know Before You Arrive
              </h2>
              <p className="text-[#4E4337] mt-2 text-sm sm:text-base">
                Simple house notes to help you settle in smoothly.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <ScrollReveal delay={0}>
                <div className="coastal-card-hover h-full bg-[#F8EFE0] p-5 sm:p-7 rounded-2xl border border-[#D6BE99] shadow-xs space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E9D7BC] text-[#9E7334] flex items-center justify-center">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                    Wi-Fi &amp; Workspace
                  </h3>
                  <p className="text-sm text-[#4E4337] leading-relaxed">
                    Network:{" "}
                    <span className="font-semibold text-[#0D3B52]">
                      {PROPERTY_INFO.wifiName}
                    </span>
                    . International power strips sit right under the desk. A
                    monitor connection is available on request and laptops can be
                    rented for a small fee and deposit.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={80}>
                <div className="coastal-card-hover h-full bg-[#F8EFE0] p-5 sm:p-7 rounded-2xl border border-[#D6BE99] shadow-xs space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E9D7BC] text-[#9E7334] flex items-center justify-center">
                    <Snowflake className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                    AC &amp; Super King Bedding
                  </h3>
                  <p className="text-sm text-[#4E4337] leading-relaxed">
                    AC remotes are inside the rooms. Keep it at{" "}
                    <span className="font-semibold text-[#0D3B52]">22°C to 24°C</span>{" "}
                    with doors shut and turn off AC and lights when going out.
                    Super King Beds have light sheets.{" "}
                    <span className="font-semibold text-[#0D3B52]">
                      Bath towels are not provided.
                    </span>
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={160}>
                <div className="coastal-card-hover h-full bg-[#F8EFE0] p-5 sm:p-7 rounded-2xl border border-[#D6BE99] shadow-xs space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E9D7BC] text-[#9E7334] flex items-center justify-center">
                    <Flame className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                    Hot Water Shower
                  </h3>
                  <p className="text-sm text-[#4E4337] leading-relaxed">
                    The geyser switch is just outside the bathroom door with a{" "}
                    <span className="font-semibold text-[#0D3B52]">
                      red indicator light
                    </span>
                    . Switch it on before your shower and switch it off right
                    after.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={80}>
                <div className="coastal-card-hover h-full bg-[#F8EFE0] p-5 sm:p-7 rounded-2xl border border-[#D6BE99] shadow-xs space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E9D7BC] text-[#9E7334] flex items-center justify-center">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                    Parking &amp; Supplies
                  </h3>
                  <p className="text-sm text-[#4E4337] leading-relaxed">
                    Free on-site parking is included. Starter toiletries are
                    waiting on arrival (mid-stay refills are not provided). If
                    anything breaks, just let us know right away.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={160}>
                <div className="coastal-card-hover h-full bg-[#F8EFE0] p-5 sm:p-7 rounded-2xl border border-[#D6BE99] shadow-xs space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E9D7BC] text-[#9E7334] flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                    Check Out at 11:00 AM
                  </h3>
                  <p className="text-sm text-[#4E4337] leading-relaxed">
                    Check out is{" "}
                    <span className="font-semibold text-[#0D3B52]">
                      strictly by 11:00 AM
                    </span>
                    . Turn off the monitor, AC and lights, drop the keys in the
                    downstairs Key Box and pull the door shut.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={240}>
                <div className="coastal-card-hover h-full bg-[#F8EFE0] p-5 sm:p-7 rounded-2xl border border-[#D6BE99] shadow-xs space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E9D7BC] text-[#9E7334] flex items-center justify-center">
                    <Train className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                    Cafés &amp; Coastal Rail
                  </h3>
                  <p className="text-sm text-[#4E4337] leading-relaxed">
                    Family Baker and Casserole Restaurant are next door, and
                    Barista and Burger King are 50m to 100m away. Mount Lavinia
                    and Dehiwala train stations are within 2 km.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* MEET YOUR HOST SECTION */}
        <section id="host" className="py-14 sm:py-20 bg-[#F8EFE0]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal variant="zoom-in">
              <div className="coastal-card-hover bg-[#F2E5D0] border border-[#D6BE99] rounded-3xl p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
                <div className="md:col-span-4 flex flex-col items-center text-center">
                  <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-[#DFC89F] shadow-md transition-transform duration-500 hover:scale-105">
                    <Image
                      src={hostImage}
                      alt={`Host ${PROPERTY_INFO.hostName}`}
                      fill
                      sizes="176px"
                      className="object-cover"
                    />
                  </div>
                  <span className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D3B52] text-[#DFC89F] text-xs font-semibold shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <Home className="w-3.5 h-3.5" />
                    Lives Directly Opposite
                  </span>
                </div>

                <div className="md:col-span-8 space-y-4">
                  <div>
                    <span className="text-xs uppercase tracking-[0.22em] text-[#9E7334] font-semibold">
                      {PROPERTY_INFO.hostType}
                    </span>
                    <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0D3B52] mt-1">
                      Hosted by {info.hostName}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-[#495B63] leading-relaxed">
                    {info.hostBio}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#0D3B52]">
                    <div className="flex items-center gap-2 bg-[#EFE2CC] px-3.5 py-2.5 rounded-xl border border-[#D6BE99]">
                      <UserCheck className="w-4 h-4 text-[#9E7334] shrink-0" />
                      <span>{PROPERTY_INFO.hostType} (not a hotel group)</span>
                    </div>
                    <div className="flex items-center gap-2 bg-[#EFE2CC] px-3.5 py-2.5 rounded-xl border border-[#D6BE99]">
                      <Globe className="w-4 h-4 text-[#9E7334] shrink-0" />
                      <span>Speaks {info.hostLanguages}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-[#EFE2CC] px-3.5 py-2.5 rounded-xl border border-[#D6BE99]">
                      <ShieldCheck className="w-4 h-4 text-[#9E7334] shrink-0" />
                      <span>{info.hostBackground || PROPERTY_INFO.hostBackground}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-[#EFE2CC] px-3.5 py-2.5 rounded-xl border border-[#D6BE99]">
                      <MessageCircle className="w-4 h-4 text-[#9E7334] shrink-0" />
                      <span>Full privacy with help right across the road</span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${PROPERTY_INFO.phones[0].raw}?text=${encodeURIComponent(
                        "Hello Chanaka! I would like to inquire about staying at Tidal Heaven."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-coastal-shine inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D3B52] hover:bg-[#156173] hover:-translate-y-0.5 text-white text-sm font-semibold transition-all duration-300"
                    >
                      <MessageCircle className="w-4 h-4 text-[#DFC89F]" />
                      Message {PROPERTY_INFO.hostName} on WhatsApp
                    </a>
                    <a
                      href={`tel:${PROPERTY_INFO.phones[0].tel}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F8EFE0] hover:bg-[#E9D7BC] hover:-translate-y-0.5 text-[#0D3B52] border border-[#D6BE99] text-sm font-semibold transition-all duration-300"
                    >
                      <Phone className="w-4 h-4 text-[#9E7334]" />
                      Call {PROPERTY_INFO.phones[0].display}
                    </a>
                    <a
                      href={PROPERTY_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F8EFE0] hover:bg-[#E9D7BC] hover:-translate-y-0.5 text-[#0D3B52] border border-[#D6BE99] text-sm font-semibold transition-all duration-300"
                    >
                      <svg
                        className="w-4 h-4 text-[#9E7334] fill-current"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                      </svg>
                      Facebook Page
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* GUEST TESTIMONIALS & GOOGLE REVIEWS */}
        <GuestStoriesSection initialReviews={initialData?.reviews} />

        {/* FAQ SECTION */}
        <section id="faq" className="py-14 sm:py-20 bg-[#F2E5D0]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-10">
              <span className="text-xs uppercase tracking-[0.22em] text-[#9E7334] font-semibold">
                Questions
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
                Frequently Asked Questions
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <FaqAccordion initialFaqs={initialData?.settings?.faqs} />
            </ScrollReveal>
          </div>
        </section>

        {/* GOOGLE MAP & LOCATION SECTION */}
        <section id="location" className="py-14 sm:py-20 bg-[#F8EFE0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
              <ScrollReveal
                variant="fade-left"
                className="lg:col-span-7 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D6BE99] shadow-sm min-h-[300px] sm:min-h-[380px] bg-[#E9D7BC]"
              >
                <iframe
                  title="Tidal Heaven Mount Lavinia Map"
                  src={PROPERTY_INFO.googleMapsEmbedUrl}
                  className="w-full h-full min-h-[300px] sm:min-h-[380px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </ScrollReveal>

              <ScrollReveal
                variant="fade-right"
                delay={120}
                className="lg:col-span-5 bg-[#0D3B52] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 flex flex-col justify-between shadow-xl"
              >
                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-[0.22em] text-[#DFC89F] font-semibold">
                    Location
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold">
                    {info.name}
                  </h2>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {info.shortAddress}. Just 10 meters off Galle Road
                    and a 3 minute walk to the beach.
                  </p>

                  <div className="space-y-2.5 pt-2 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#DFC89F] shrink-0 mt-0.5" />
                      <span>{info.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Coffee className="w-5 h-5 text-[#DFC89F] shrink-0" />
                      <span>Next to Family Baker &amp; Family Super</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-[#DFC89F] shrink-0" />
                      <span>
                        {info.hostName}: {[info.phone1, info.phone2].filter(Boolean).join(" / ")}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-7 space-y-3">
                  <Link
                    href="/booking"
                    className="btn-coastal-shine w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#B69156] hover:bg-[#a37f46] text-white font-semibold text-sm transition-colors"
                  >
                    Book Your Stay
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={PROPERTY_INFO.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-medium transition-colors"
                    >
                      <Navigation className="w-4 h-4 text-[#DFC89F]" />
                      Google Maps
                    </a>
                    <a
                      href={`https://wa.me/${PROPERTY_INFO.phones[0].raw}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#156173] hover:bg-[#1b798f] text-white text-xs sm:text-sm font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#DFC89F]" />
                      WhatsApp Host
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F2E5D0]/95 backdrop-blur-md border-t border-[#D6BE99] px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
        <div>
          <p className="font-serif-display text-lg font-semibold text-[#0D3B52] leading-none">
            {info.name}
          </p>
          <p className="text-[11px] text-[#4E4337] mt-0.5">
            From ${minPriceUsd} ({toLkr(minPriceUsd)}) / night • 3 min to Beach
          </p>
        </div>
        <Link
          href="/booking"
          className="btn-coastal-shine inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0D3B52] text-white text-xs font-semibold shadow-sm"
        >
          <CalendarCheck className="w-4 h-4 text-[#DFC89F]" />
          Book Now
        </Link>
      </div>

      <Footer
        initialLogo={initialData?.settings?.logoImage}
        initialInfo={initialData?.settings?.propertyInfo}
      />
    </div>
  );
}
