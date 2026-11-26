"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, CalendarCheck } from "lucide-react";

const NAV_LINKS = [
  { label: "Rooms", href: "/#rooms" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Destinations", href: "/#destinations" },
  { label: "Guest Guide", href: "/#guest-guide" },
  { label: "FAQ", href: "/#faq" },
  { label: "Location", href: "/#location" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-[#B69156]/40 shadow-sm bg-[#F5F0E6] shrink-0">
            <Image
              src="/images/logo.jpeg"
              alt="Tidal Heaven Mount Lavinia Logo"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div>
            <span className="font-serif-display text-xl sm:text-2xl font-semibold tracking-wide text-[#0D3B52] block leading-none">
              Tidal Heaven
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#B69156] font-medium">
              Mount Lavinia
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#2A4A58] hover:text-[#0D3B52] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#B69156] hover:after:w-full after:transition-all"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/booking"
            className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-[#0D3B52]/20 bg-white text-[#0D3B52] text-xs sm:text-sm font-semibold hover:bg-[#0D3B52] hover:text-white transition-all shadow-xs"
          >
            <CalendarCheck className="w-4 h-4 text-[#B69156]" />
            Book Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-xl text-[#0D3B52] hover:bg-[#EDF4F6] active:scale-95 transition-all"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F4] border-b border-[#E5DEC9] px-5 py-5 space-y-1.5 shadow-lg">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-base font-medium text-[#0D3B52] hover:bg-[#EDF4F6] transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0D3B52] text-white text-sm font-semibold shadow-sm"
            >
              <CalendarCheck className="w-4 h-4 text-[#DFC89F]" />
              Book Your Stay
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
