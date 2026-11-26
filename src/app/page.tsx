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
  Star,
  Phone,
  MessageCircle,
  Navigation,
  ShoppingBag,
  Coffee,
  Train,
  AlertCircle,
  CalendarCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GallerySection from "@/components/GallerySection";
import FaqAccordion from "@/components/FaqAccordion";
import {
  PROPERTY_INFO,
  ROOMS,
  STEP_OUT_CONVENIENCES,
  TOURISM_DESTINATIONS,
  GUEST_TESTIMONIALS,
} from "@/data/property";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative min-h-[78vh] sm:min-h-[84vh] flex items-center overflow-hidden bg-[#0D3B52]">
          <Image
            src="/images/destinations/mount-lavinia-beach.jpg"
            alt="Mount Lavinia Beach near Tidal Heaven"
            fill
            priority
            className="object-cover opacity-50 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D3B52]/70 via-[#0D3B52]/50 to-[#0D3B52]/90" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 w-full">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[#DFC89F] text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold mb-5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                2B Peiris Road, Mount Lavinia
              </div>

              <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.08] tracking-tight">
                Where Cosy Meets the Coast
              </h1>

              <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-white/90 max-w-xl mx-auto leading-relaxed">
                A bright, peaceful apartment just a 3 minute walk from Mount
                Lavinia Beach, with fast SLT Fiber 5G and comfortable king beds.
              </p>

              <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link
                  href="/booking"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 rounded-xl bg-[#B69156] hover:bg-[#a37f46] text-white font-semibold text-sm sm:text-base shadow-lg shadow-black/25 transition-all"
                >
                  Book Your Stay
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#rooms"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white font-semibold text-sm sm:text-base transition-all"
                >
                  View Rooms
                </Link>
              </div>
            </div>

            {/* Quick Highlights Strip */}
            <div className="mt-10 sm:mt-14 max-w-4xl mx-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 sm:p-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-white">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#156173]/80 text-[#DFC89F] shrink-0">
                  <Navigation className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-white/70 truncate">Beach</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    3 Min Walk
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#156173]/80 text-[#DFC89F] shrink-0">
                  <Wifi className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-white/70 truncate">Wi-Fi</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    SLT Fiber 5G
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#156173]/80 text-[#DFC89F] shrink-0">
                  <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-white/70 truncate">Food &amp; Shop</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    Next Door
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="p-2 sm:p-2.5 rounded-xl bg-[#156173]/80 text-[#DFC89F] shrink-0">
                  <Car className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-white/70 truncate">Parking</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    Free On-Site
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ROOMS & SUITES SECTION */}
        <section id="rooms" className="py-14 sm:py-20 bg-[#FAF8F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
              <span className="text-xs uppercase tracking-[0.22em] text-[#B69156] font-semibold">
                Your Stay
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
                Our Rooms &amp; Suites
              </h2>
              <p className="text-[#4B6875] mt-2 text-sm sm:text-base">
                Book the full Two Bedroom Apartment for up to 4 guests or the
                Superior King Room for 2 guests.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {ROOMS.map((room) => (
                <div
                  key={room.id}
                  className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E5DEC9] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-60 sm:h-80 w-full overflow-hidden">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-full bg-[#0D3B52]/90 backdrop-blur-xs text-white text-xs font-semibold flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#DFC89F]" />
                      Up to {room.maxGuests} Guests
                    </div>
                  </div>

                  <div className="p-5 sm:p-8 flex-1 flex flex-col">
                    <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0D3B52]">
                      {room.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs uppercase tracking-wider text-[#B69156] font-semibold mt-1">
                      {room.sizeNote}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {room.beds.map((bed, idx) => (
                        <span
                          key={`${room.id}-bed-${idx}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EDF4F6] text-[#0D3B52] text-xs font-semibold"
                        >
                          <BedDouble className="w-4 h-4 text-[#156173]" />
                          {bed}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3.5 text-sm text-[#4B6875] leading-relaxed">
                      {room.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#2A4A58]">
                      {room.highlights.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#156173] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-[#F0ECE1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs sm:text-sm font-medium text-[#4B6875]">
                        Pick your Check In &amp; Check Out dates
                      </span>
                      <Link
                        href={`/booking?room=${room.id}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white text-sm font-semibold transition-colors shadow-sm"
                      >
                        Book This Room
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STEP-OUT CONVENIENCE */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs uppercase tracking-[0.22em] text-[#B69156] font-semibold">
                Right Outside
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] leading-tight">
                Everything at Your Doorstep
              </h2>
              <p className="text-[#4B6875] text-sm sm:text-base leading-relaxed">
                Quiet coastal comfort inside, with a bakery, restaurant,
                supermarket, and Galle Road just steps outside.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {STEP_OUT_CONVENIENCES.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9]"
                  >
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#156173]">
                      {item.distance}
                    </span>
                    <h3 className="font-semibold text-[#0D3B52] mt-1 text-sm sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#4B6875] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/booking"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#156173] hover:bg-[#0D3B52] text-white font-semibold text-sm transition-colors"
                >
                  Check Available Dates
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4 items-center">
              <div className="relative h-56 sm:h-96 rounded-2xl sm:rounded-3xl overflow-hidden shadow-md sm:translate-y-4">
                <Image
                  src="/images/exterior-entrance.jpeg"
                  alt="Tidal Heaven Entrance"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-64 sm:h-[26rem] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg sm:-translate-y-4">
                <Image
                  src="/images/beach-sign.jpeg"
                  alt="Happiness is Barefoot on the Beach"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* NEARBY TOURISM DESTINATIONS */}
        <section id="destinations" className="py-14 sm:py-20 bg-[#EDF4F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
              <span className="text-xs uppercase tracking-[0.22em] text-[#B69156] font-semibold">
                Explore Nearby
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
                Places to Visit Around You
              </h2>
              <p className="text-[#4B6875] mt-2 text-sm sm:text-base">
                Golden beaches, oceanfront dining, nature parks, and scenic
                coastal train rides are all close by.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
              {TOURISM_DESTINATIONS.map((dest) => (
                <div
                  key={dest.id}
                  className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-[#DCE8EC] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-52 sm:h-56 overflow-hidden">
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D3B52]/85 via-[#0D3B52]/20 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <span className="text-[11px] uppercase tracking-widest text-[#DFC89F] font-semibold">
                        {dest.category} • {dest.distance}
                      </span>
                      <h3 className="font-serif-display text-2xl font-semibold mt-0.5">
                        {dest.name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-5 text-sm text-[#4B6875] leading-relaxed flex-1">
                    {dest.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <GallerySection />

        {/* QUICK GUEST GUIDE */}
        <section id="guest-guide" className="py-14 sm:py-20 bg-[#FAF8F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
              <span className="text-xs uppercase tracking-[0.22em] text-[#B69156] font-semibold">
                Guest Guide
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
                Good to Know Before You Arrive
              </h2>
              <p className="text-[#4B6875] mt-2 text-sm sm:text-base">
                Simple house notes to help you settle in smoothly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-white p-5 sm:p-7 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDF4F6] text-[#156173] flex items-center justify-center">
                  <Laptop className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                  Wi-Fi &amp; Workspace
                </h3>
                <p className="text-sm text-[#4B6875] leading-relaxed">
                  Network:{" "}
                  <span className="font-semibold text-[#0D3B52]">
                    {PROPERTY_INFO.wifiName}
                  </span>
                  . International power strips sit right under the desk. A
                  monitor connection is available on request, and laptops can be
                  rented for a small fee and deposit.
                </p>
              </div>

              <div className="bg-white p-5 sm:p-7 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDF4F6] text-[#156173] flex items-center justify-center">
                  <Snowflake className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                  AC &amp; Bedding
                </h3>
                <p className="text-sm text-[#4B6875] leading-relaxed">
                  AC remotes are inside the rooms. Keep it at{" "}
                  <span className="font-semibold text-[#0D3B52]">22°C to 24°C</span>{" "}
                  with doors shut, and turn off AC and lights when going out.
                  Beds have light sheets.{" "}
                  <span className="font-semibold text-[#0D3B52]">
                    Bath towels are not provided.
                  </span>
                </p>
              </div>

              <div className="bg-white p-5 sm:p-7 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDF4F6] text-[#156173] flex items-center justify-center">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                  Hot Water Shower
                </h3>
                <p className="text-sm text-[#4B6875] leading-relaxed">
                  The geyser switch is just outside the bathroom door with a{" "}
                  <span className="font-semibold text-[#0D3B52]">
                    red indicator light
                  </span>
                  . Switch it on before your shower and switch it off right
                  after.
                </p>
              </div>

              <div className="bg-white p-5 sm:p-7 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDF4F6] text-[#156173] flex items-center justify-center">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                  Parking &amp; Supplies
                </h3>
                <p className="text-sm text-[#4B6875] leading-relaxed">
                  Free on-site parking is included. Starter toiletries are
                  waiting on arrival (mid-stay refills are not provided). If
                  anything breaks, just let us know right away.
                </p>
              </div>

              <div className="bg-white p-5 sm:p-7 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDF4F6] text-[#156173] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                  Check Out at 10:00 AM
                </h3>
                <p className="text-sm text-[#4B6875] leading-relaxed">
                  Check out is{" "}
                  <span className="font-semibold text-[#0D3B52]">
                    strictly by 10:00 AM
                  </span>
                  . Turn off the monitor, AC, and lights, drop the keys in the
                  downstairs Key Box, and pull the door shut.
                </p>
              </div>

              <div className="bg-white p-5 sm:p-7 rounded-2xl border border-[#E5DEC9] shadow-xs space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDF4F6] text-[#156173] flex items-center justify-center">
                  <Train className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0D3B52]">
                  Cafés &amp; Coastal Rail
                </h3>
                <p className="text-sm text-[#4B6875] leading-relaxed">
                  Family Baker and Casserole Restaurant are next door, and
                  Barista and Burger King are 100m away. Mount Lavinia and
                  Dehiwala train stations are within 2 km.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* GUEST TESTIMONIALS */}
        <section className="py-14 sm:py-20 bg-[#E6F1F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
              <span className="text-xs uppercase tracking-[0.22em] text-[#B69156] font-semibold">
                Guest Stories
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
                What Guests Loved
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {GUEST_TESTIMONIALS.map((t) => (
                <div
                  key={t.author}
                  className="bg-white rounded-2xl p-6 sm:p-7 shadow-xs border border-[#D4E6EC] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#B69156] mb-3.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-base text-[#2A4A58] leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-[#F0ECE1]">
                    <p className="font-semibold text-[#0D3B52] text-sm">
                      {t.author}
                    </p>
                    <p className="text-xs text-[#6B8591]">{t.origin}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="py-14 sm:py-20 bg-[#FAF8F4]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs uppercase tracking-[0.22em] text-[#B69156] font-semibold">
                Questions
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
                Frequently Asked Questions
              </h2>
            </div>
            <FaqAccordion />
          </div>
        </section>

        {/* GOOGLE MAP & HOST CONTACT SECTION */}
        <section id="location" className="py-14 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
              <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E5DEC9] shadow-sm min-h-[300px] sm:min-h-[380px] bg-[#EDF4F6]">
                <iframe
                  title="Tidal Heaven Mount Lavinia Map"
                  src={PROPERTY_INFO.googleMapsEmbedUrl}
                  className="w-full h-full min-h-[300px] sm:min-h-[380px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="lg:col-span-5 bg-[#0D3B52] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 flex flex-col justify-between shadow-xl">
                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-[0.22em] text-[#DFC89F] font-semibold">
                    Location
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold">
                    {PROPERTY_INFO.name}
                  </h2>
                  <p className="text-sm text-white/80 leading-relaxed">
                    2B Peiris Road, Mount Lavinia. Just 10 meters off Galle Road
                    and a 3 minute walk to the beach.
                  </p>

                  <div className="space-y-2.5 pt-2 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#DFC89F] shrink-0 mt-0.5" />
                      <span>{PROPERTY_INFO.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Coffee className="w-5 h-5 text-[#DFC89F] shrink-0" />
                      <span>Next to Family Baker &amp; Family Super</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-[#DFC89F] shrink-0" />
                      <span>
                        {PROPERTY_INFO.hostName}: 077 944 9555 / 077 369 9555
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-7 space-y-3">
                  <Link
                    href="/booking"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#B69156] hover:bg-[#a37f46] text-white font-semibold text-sm transition-colors"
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
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-t border-[#E5DEC9] px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
        <div>
          <p className="font-serif-display text-lg font-semibold text-[#0D3B52] leading-none">
            Tidal Heaven
          </p>
          <p className="text-[11px] text-[#4B6875] mt-0.5">
            3 min walk to Beach
          </p>
        </div>
        <Link
          href="/booking"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0D3B52] text-white text-xs font-semibold shadow-sm"
        >
          <CalendarCheck className="w-4 h-4 text-[#DFC89F]" />
          Book Now
        </Link>
      </div>

      <Footer />
    </div>
  );
}
