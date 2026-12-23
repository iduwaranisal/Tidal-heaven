import { getSiteDataAction } from "@/app/actions/public";
import {
  PROPERTY_INFO,
  ROOMS,
  USD_TO_LKR_RATE,
  formatLkr,
} from "@/data/property";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const data = await getSiteDataAction();
  const info = data?.settings?.propertyInfo || PROPERTY_INFO;
  const rooms =
    Array.isArray(data?.rooms) && data.rooms.length > 0 ? data.rooms : ROOMS;
  const rate = data?.settings?.usdToLkrRate || USD_TO_LKR_RATE;

  const lines = [
    `# ${info.name || SITE_NAME}`,
    "",
    `> ${info.tagline || PROPERTY_INFO.tagline}. Apartments and Suites in Mount Lavinia, Sri Lanka — a peaceful 2-bedroom coastal apartment and Super King suites at ${info.address || PROPERTY_INFO.address}, just a 3-minute walk from Mount Lavinia Beach and 10 meters off Galle Road.`,
    "",
    "## Key Facts",
    `- Address: ${info.address || PROPERTY_INFO.address}`,
    "- Coordinates: 6.8305, 79.8636 (Mount Lavinia, Western Province, Sri Lanka)",
    "- Beach distance: 3-minute walk to Mount Lavinia Beach",
    `- Wi-Fi: ${info.wifiName || PROPERTY_INFO.wifiName}`,
    `- Check-out: ${info.checkOutTime || PROPERTY_INFO.checkOutTime}`,
    `- Host: ${info.hostName || PROPERTY_INFO.hostName} (${info.hostBackground || PROPERTY_INFO.hostBackground})`,
    `- Languages: ${info.hostLanguages || PROPERTY_INFO.hostLanguages}`,
    `- Direct Phone / WhatsApp: ${PROPERTY_INFO.phones.map((p) => p.display).join(" / ")}`,
    "- Amenities: Super King beds (72\" x 78\"), air conditioning, SLT Fiber 5G Wi-Fi, dedicated remote-work desk, kitchenette, lounge, hot water rain shower, free on-site parking.",
    "- Shared bathroom design: For individual room bookings, the shower, vanity area, and toilet each have their own separate door and space.",
    "",
    "## Accommodation Options & Direct Rates",
    ...rooms.map(
      (r: { id: string; name: string; priceUsd: number; maxGuests: number; accessLabel?: string }) =>
        `- [${r.name}](${SITE_URL}/booking?room=${r.id}): $${r.priceUsd} USD (${formatLkr(r.priceUsd, rate)}) per night, up to ${r.maxGuests} guests${r.accessLabel ? ` — ${r.accessLabel}` : ""}`
    ),
    "",
    "## Pages",
    `- [Home](${SITE_URL}/): Overview, rooms, gallery, host profile, guest reviews, FAQs, and map.`,
    `- [Book Your Stay](${SITE_URL}/booking): Live availability calendar, long-stay discount calculator, and direct booking request form.`,
    `- [Places to Visit](${SITE_URL}/places): Guide to Mount Lavinia Beach, Mount Lavinia Hotel, Dehiwala Zoo, Port City Colombo, Bellanwila Wetland Park, and local dining.`,
    "",
    "## Detailed AI Knowledge Base",
    `- [Full Property Guide (llms-full.txt)](${SITE_URL}/llms-full.txt): Complete room descriptions, live long-stay discounts, destinations, and FAQs.`,
    "",
    "## External Links",
    `- Google Maps: ${PROPERTY_INFO.googleMapsLink}`,
    `- Facebook: ${PROPERTY_INFO.facebookUrl}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
