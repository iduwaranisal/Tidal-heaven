"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, CalendarCheck } from "lucide-react";
import { getSiteDataAction } from "@/app/actions/public";

const NAV_LINKS = [
  { label: "Rooms", href: "/#rooms" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Destinations", href: "/#destinations" },
  { label: "Guest Guide", href: "/#guest-guide" },
  { label: "FAQ", href: "/#faq" },
  { label: "Location", href: "/#location" },
];

function getCrispLogoUrl(url: string) {
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", "/upload/w_256,h_256,c_fill,g_center,q_100,e_sharpen:80/");
  }
  return url;
}

export default function Navbar({ initialLogo }: { initialLogo?: string } = {}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [logoSrc, setLogoSrc] = useState(
    initialLogo ||
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205788/tidal-heaven/logo.jpg"
  );

  useEffect(() => {
    if (initialLogo) return;
    getSiteDataAction()
      .then((d) => {
        if (d.settings?.logoImage) setLogoSrc(d.settings.logoImage);
      })
      .catch(() => {});
  }, [initialLogo]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#F2E5D0]/95 backdrop-blur-md border-[#D6BE99] shadow-md"
          : "bg-[#F2E5D0]/90 backdrop-blur-sm border-[#D6BE99]/70"
      }`}
    >
      {/* Top Coastal Scroll Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-transparent overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#B68945] via-[#DFC89F] to-[#0D3B52] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "h-14 sm:h-16" : "h-16 sm:h-20"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-[#B69156]/70 shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-105">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getCrispLogoUrl(logoSrc)}
              alt="Tidal Heaven Mount Lavinia Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-serif-display text-xl sm:text-2xl font-semibold tracking-wide text-[#0D3B52] block leading-none transition-colors group-hover:text-[#156173]">
              Tidal Heaven
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#9E7334] font-medium">
              Mount Lavinia
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-full text-sm font-medium text-[#2A4A58] hover:text-[#0D3B52] hover:bg-[#E9D7BC]/70 transition-all duration-200 relative group"
            >
              <span>{item.label}</span>
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] rounded-full bg-[#B68945] group-hover:w-1/2 transition-all duration-300" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/booking"
            className="btn-coastal-shine hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-[#B68945]/50 bg-[#0D3B52] text-white text-xs sm:text-sm font-semibold hover:bg-[#156173] hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
          >
            <CalendarCheck className="w-4 h-4 text-[#DFC89F]" />
            Book Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-xl text-[#0D3B52] hover:bg-[#E9D7BC] active:scale-95 transition-all"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with smooth slide/fade */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out bg-[#F2E5D0] border-b border-[#D6BE99] ${
          mobileOpen ? "max-h-96 opacity-100 py-4 px-5 shadow-lg" : "max-h-0 opacity-0 py-0 px-5 border-b-0"
        }`}
      >
        <div className="space-y-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3.5 rounded-xl text-base font-medium text-[#0D3B52] hover:bg-[#E9D7BC] hover:translate-x-1 transition-all duration-200"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="btn-coastal-shine w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0D3B52] text-white text-sm font-semibold shadow-sm"
            >
              <CalendarCheck className="w-4 h-4 text-[#DFC89F]" />
              Book Your Stay
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
