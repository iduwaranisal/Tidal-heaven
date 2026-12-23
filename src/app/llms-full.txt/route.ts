import { getSiteDataAction } from "@/app/actions/public";
import {
  ALL_DESTINATIONS,
  FAQ_ITEMS,
  LONG_STAY_DISCOUNTS,
  PROPERTY_INFO,
  ROOMS,
  SHARED_BATHROOM_NOTE,
  USD_TO_LKR_RATE,
  formatDiscountScope,
  formatLkr,
  type DestinationItem,
  type FaqItem,
  type LongStayDiscountTier,
  type RoomOption,
} from "@/data/property";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const data = await getSiteDataAction();
  const info = data?.settings?.propertyInfo || PROPERTY_INFO;
  const rooms: RoomOption[] =
    Array.isArray(data?.rooms) && data.rooms.length > 0 ? data.rooms : ROOMS;
  const destinations: DestinationItem[] =
    Array.isArray(data?.destinations) && data.destinations.length > 0
      ? data.destinations
      : ALL_DESTINATIONS;
  const faqs: FaqItem[] =
    Array.isArray(data?.settings?.faqs) && data.settings.faqs.length > 0
      ? data.settings.faqs
      : FAQ_ITEMS;
  const discounts: LongStayDiscountTier[] =
    Array.isArray(data?.settings?.longStayDiscounts) &&
    data.settings.longStayDiscounts.length > 0
      ? data.settings.longStayDiscounts
      : LONG_STAY_DISCOUNTS;
  const rate = data?.settings?.usdToLkrRate || USD_TO_LKR_RATE;

  const lines = [
    `# ${info.name || SITE_NAME} — Complete Property Guide`,
    "",
    `> ${info.tagline || PROPERTY_INFO.tagline}. Apartments and Suites in Mount Lavinia, Sri Lanka.`,
    "",
    "## Overview",
    info.heroDescription ||
      "A warm, quiet coastal home just a 3 minute walk from Mount Lavinia Beach. Wake up to soft sea breezes, cosy rooms and golden sunsets by the shore.",
    "",
    `- **Canonical Website**: ${SITE_URL}`,
    `- **Address**: ${info.address || PROPERTY_INFO.address}`,
    "- **Geo Coordinates**: 6.8305, 79.8636",
    "- **Location Highlight**: 10 meters off Galle Road, 3-minute walk to Mount Lavinia Beach, steps from Family Baker & Family Super.",
    `- **Wi-Fi**: ${info.wifiName || PROPERTY_INFO.wifiName}`,
    `- **Check-Out**: ${info.checkOutTime || PROPERTY_INFO.checkOutTime}`,
    "- **Pets**: Not allowed",
    "- **Bath Towels**: Not provided (starter toiletries are included)",
    "",
    "## Rooms & Suites (Direct Booking Rates)",
    ...rooms.flatMap((room) => [
      `### ${room.name}`,
      `- **Rate**: $${room.priceUsd} USD / ${formatLkr(room.priceUsd, rate)} per night`,
      `- **Capacity**: Up to ${room.maxGuests} guests`,
      `- **Access**: ${room.accessLabel}`,
      `- **Layout**: ${room.sizeNote}`,
      `- **Beds**: ${room.beds.join(", ")}`,
      `- **Description**: ${room.description}`,
      `- **Highlights**: ${room.highlights.join("; ")}`,
      `- **Direct Booking URL**: ${SITE_URL}/booking?room=${room.id}`,
      "",
    ]),
    "## Shared Bathroom Layout (Individual Room Bookings)",
    SHARED_BATHROOM_NOTE,
    "",
    "## Long-Stay Discounts",
    ...[...discounts]
      .sort((a, b) => a.minNights - b.minNights)
      .map(
        (tier) =>
          `- **${tier.minNights}+ nights**: ${tier.percent}% OFF — applies to: ${formatDiscountScope(tier, rooms)}`
      ),
    "",
    "## Host Information",
    `- **Host**: ${info.hostName || PROPERTY_INFO.hostName} (${PROPERTY_INFO.hostType})`,
    `- **Background**: ${info.hostBackground || PROPERTY_INFO.hostBackground}`,
    `- **Languages Spoken**: ${info.hostLanguages || PROPERTY_INFO.hostLanguages}`,
    `- **Bio**: ${info.hostBio || PROPERTY_INFO.hostBio}`,
    `- **Phone / WhatsApp**: ${PROPERTY_INFO.phones.map((p) => p.display).join(" / ")}`,
    `- **Google Maps**: ${PROPERTY_INFO.googleMapsLink}`,
    `- **Facebook**: ${PROPERTY_INFO.facebookUrl}`,
    "",
    "## Nearby Places to Visit",
    ...destinations.map(
      (d) => `- **${d.name}** (${d.distance}, ${d.category}): ${d.description}`
    ),
    "",
    "## Frequently Asked Questions (FAQ)",
    ...faqs.flatMap((faq) => [
      `### ${faq.question}`,
      faq.answer,
      "",
    ]),
    "## How to Book",
    `Visit ${SITE_URL}/booking to check live availability across all rooms, view exact USD and LKR totals with automatic long-stay discounts, and submit a direct booking request or message ${info.hostName || PROPERTY_INFO.hostName} on WhatsApp.`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
