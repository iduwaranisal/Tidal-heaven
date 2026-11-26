import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Wifi, Clock, MessageCircle } from "lucide-react";
import { PROPERTY_INFO } from "@/data/property";

export default function Footer() {
  return (
    <footer className="bg-[#0D3B52] text-white/90 mt-auto pb-20 sm:pb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#DFC89F]/50 bg-[#FAF8F4] shrink-0">
              <Image
                src="/images/logo.jpeg"
                alt="Tidal Heaven"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="font-serif-display text-2xl font-semibold text-white leading-none">
                Tidal Heaven
              </h3>
              <p className="text-[11px] text-[#DFC89F] tracking-wider uppercase mt-1">
                {PROPERTY_INFO.tagline}
              </p>
            </div>
          </div>
          <p className="text-sm text-white/75 leading-relaxed">
            A clean, peaceful coastal apartment in Mount Lavinia, 3 minutes from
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
            <span>{PROPERTY_INFO.address}</span>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-white/80">
            <Wifi className="w-4 h-4 text-[#DFC89F] shrink-0" />
            <span>Wi-Fi: {PROPERTY_INFO.wifiName}</span>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-white/80">
            <Clock className="w-4 h-4 text-[#DFC89F] shrink-0" />
            <span>Check Out: {PROPERTY_INFO.checkOutTime}</span>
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
              {PROPERTY_INFO.hostName}
            </span>{" "}
            directly:
          </p>
          <div className="space-y-1.5">
            {PROPERTY_INFO.phones.map((p) => (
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
          <a
            href={`https://wa.me/${PROPERTY_INFO.phones[0].raw}?text=${encodeURIComponent(
              "Hello Chanaka! I would like to ask about staying at Tidal Heaven in Mount Lavinia."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 rounded-xl bg-[#156173] hover:bg-[#1b798f] text-white text-sm font-medium transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#DFC89F]" />
            WhatsApp Host
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-white/60">
        © 2026 Tidal Heaven, Mount Lavinia. 2B Peiris Road, Mount Lavinia, Sri Lanka.
      </div>
    </footer>
  );
}
