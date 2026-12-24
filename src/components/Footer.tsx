"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Phone, Wifi, Clock, MessageCircle } from "lucide-react";
import { PROPERTY_INFO } from "@/data/property";
import { getSiteDataAction } from "@/app/actions/public";

function getCrispLogoUrl(url: string) {
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", "/upload/w_256,h_256,c_fill,g_center,q_100,e_sharpen:80/");
  }
  return url;
}

export default function Footer({
  initialLogo,
  initialInfo,
}: {
  initialLogo?: string;
  initialInfo?: {
    name?: string;
    tagline?: string;
    address?: string;
    wifiName?: string;
    checkOutTime?: string;
    hostName?: string;
    phone1?: string;
    phone2?: string;
  } | null;
} = {}) {
  const [logoSrc, setLogoSrc] = useState(
    initialLogo ||
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205788/tidal-heaven/logo.jpg"
  );
  const [info, setInfo] = useState(initialInfo || null);

  useEffect(() => {
    if (initialLogo && initialInfo) return;
    getSiteDataAction()
      .then((d) => {
        if (!initialLogo && d.settings?.logoImage) setLogoSrc(d.settings.logoImage);
        if (!initialInfo && d.settings?.propertyInfo) setInfo(d.settings.propertyInfo);
      })
      .catch(() => {});
  }, [initialLogo, initialInfo]);

  const brandName = info?.name || PROPERTY_INFO.name;
  const tagline = info?.tagline || PROPERTY_INFO.tagline;
  const address = info?.address || PROPERTY_INFO.address;
  const wifiName = info?.wifiName || PROPERTY_INFO.wifiName;
  const checkOutTime = info?.checkOutTime || PROPERTY_INFO.checkOutTime;
  const hostName = info?.hostName || PROPERTY_INFO.hostName;
  const phones = [
    info?.phone1
      ? {
          display: info.phone1,
          tel: info.phone1.replace(/\s+/g, ""),
          raw: info.phone1.replace(/[^0-9]/g, ""),
        }
      : PROPERTY_INFO.phones[0],
    info?.phone2
      ? {
          display: info.phone2,
          tel: info.phone2.replace(/\s+/g, ""),
          raw: info.phone2.replace(/[^0-9]/g, ""),
        }
      : PROPERTY_INFO.phones[1],
  ].filter((p): p is { display: string; tel: string; raw: string } => Boolean(p));

  return (
    <footer className="bg-[#0D3B52] text-white/90 mt-auto pb-20 sm:pb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="relative w-13 h-13 rounded-full overflow-hidden border border-[#DFC89F]/60 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getCrispLogoUrl(logoSrc)}
                alt="Tidal Heaven"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-serif-display text-2xl font-semibold text-white leading-none">
                {brandName}
              </h3>
              <p className="text-[11px] text-[#DFC89F] tracking-wider uppercase mt-1">
                {tagline}
              </p>
            </div>
          </div>
          <p className="text-xs font-medium tracking-wide text-[#DFC89F]/95">
            Apartments and Suites in Mount Lavinia
          </p>
          <p className="text-sm text-white/75 leading-relaxed">
            A warm, peaceful coastal apartment in Mount Lavinia, 3 minutes from
            the beach and steps from Galle Road.
          </p>
        </div>

        {/* Address & Quick Info */}
        <div className="space-y-2.5">
          <h4 className="font-serif-display text-lg font-semibold text-[#DFC89F]">
            Stay Details
          </h4>
          <div className="flex items-start gap-2.5 text-sm text-white/80">
            <MapPin className="w-4 h-4 text-[#DFC89F] shrink-0 mt-0.5" />
            <span>{address}</span>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-white/80">
            <Wifi className="w-4 h-4 text-[#DFC89F] shrink-0" />
            <span>Wi-Fi: {wifiName}</span>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-white/80">
            <Clock className="w-4 h-4 text-[#DFC89F] shrink-0" />
            <span>Check Out: {checkOutTime}</span>
          </div>
        </div>

        {/* Explore Links */}
        <div className="space-y-2.5">
          <h4 className="font-serif-display text-lg font-semibold text-[#DFC89F]">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <Link href="/#rooms" className="hover:text-white transition-colors">
                Rooms &amp; Suites
              </Link>
            </li>
            <li>
              <Link
                href="/#destinations"
                className="hover:text-white transition-colors"
              >
                Nearby Places
              </Link>
            </li>
            <li>
              <Link
                href="/#guest-guide"
                className="hover:text-white transition-colors"
              >
                Guest Guide
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-white transition-colors">
                FAQ
              </Link>
            </li>
            <li>
              <Link
                href="/booking"
                className="text-[#DFC89F] font-medium hover:underline"
              >
                Book Your Dates →
              </Link>
            </li>
          </ul>
        </div>

        {/* Host Contact */}
        <div className="space-y-2.5">
          <h4 className="font-serif-display text-lg font-semibold text-[#DFC89F]">
            Need Help?
          </h4>
          <p className="text-sm text-white/80">
            Call or WhatsApp{" "}
            <span className="font-semibold text-white">
              {hostName}
            </span>{" "}
            directly:
          </p>
          <div className="space-y-1.5">
            {phones.map((p) => (
              <a
                key={p.raw}
                href={`tel:${p.tel}`}
                className="flex items-center gap-2 text-sm text-white/90 hover:text-[#DFC89F] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#DFC89F]" />
                {p.display}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            <a
              href={`https://wa.me/${PROPERTY_INFO.phones[0].raw}?text=${encodeURIComponent(
                "Hello Chanaka! I would like to ask about staying at Tidal Heaven in Mount Lavinia."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B69156] hover:bg-[#a37f46] text-white text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#FFFDF9]" />
              WhatsApp Host
            </a>
            <a
              href={PROPERTY_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tidal Heaven Facebook Page"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <svg
                className="w-4 h-4 text-[#DFC89F] fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-white/60">
        © 2026 Tidal Heaven, Mount Lavinia. 2B Peiris Road, Mount Lavinia, Sri Lanka.
      </div>
    </footer>
  );
}
