import {
  FAQ_ITEMS,
  GALLERY_IMAGES,
  GUEST_TESTIMONIALS,
  PROPERTY_INFO,
  ROOMS,
} from "@/data/property";

export const SITE_URL = "https://www.tidalheaven.com";
export const SITE_NAME = "Tidal Heaven";
export const SITE_TAGLINE = "Where Cosy Meets the Coast";

export const DEFAULT_OG_IMAGE =
  "https://res.cloudinary.com/e45fjydn/image/upload/w_1200,h_630,c_fill,g_center,q_auto,f_auto/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg";

export const LOGO_URL =
  "https://res.cloudinary.com/e45fjydn/image/upload/v1796205788/tidal-heaven/logo.jpg";

export function buildHomeJsonLd() {
  const websiteSchema = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: ["Tidal Heaven Mount Lavinia", "Tidal Heaven @ Mount Lavinia"],
    description:
      "Tidal Heaven in Mount Lavinia, Sri Lanka — warm coastal 2-bedroom apartment and Super King suites 3 minutes from Mount Lavinia Beach.",
    inLanguage: "en",
    publisher: {
      "@id": `${SITE_URL}/#lodging`,
    },
  };

  const reviewDates = ["2026-10-15", "2026-11-02", "2026-11-20"];
  const allImages = Array.from(
    new Set([
      DEFAULT_OG_IMAGE,
      ...ROOMS.map((room) => room.image),
      ...GALLERY_IMAGES.map((img) => img.src),
    ])
  );

  const lodgingSchema = {
    "@type": ["LodgingBusiness", "VacationRental"],
    "@id": `${SITE_URL}/#lodging`,
    identifier: "tidal-heaven-mount-lavinia",
    additionalType: "Apartment",
    name: SITE_NAME,
    alternateName: "Tidal Heaven @ Mount Lavinia",
    url: SITE_URL,
    logo: LOGO_URL,
    image: allImages,
    description:
      "Warm, peaceful coastal apartment and Super King suites at 2B Peiris Road, Mount Lavinia, Sri Lanka. 3 minutes from Mount Lavinia Beach with SLT Fiber 5G Wi-Fi, dedicated workspace, AC, kitchen, and free parking.",
    slogan: SITE_TAGLINE,
    telephone: PROPERTY_INFO.phones.map((p) => p.tel),
    priceRange: "$30 - $50",
    currenciesAccepted: "USD, LKR",
    checkoutTime: "11:00",
    numberOfRooms: 2,
    petsAllowed: false,
    address: {
      "@type": "PostalAddress",
      streetAddress: "2B Peiris Road",
      addressLocality: "Mount Lavinia",
      addressRegion: "Western Province",
      postalCode: "10370",
      addressCountry: "LK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.8305,
      longitude: 79.8636,
    },
    hasMap: PROPERTY_INFO.googleMapsLink,
    sameAs: [PROPERTY_INFO.facebookUrl, PROPERTY_INFO.googleMapsLink],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Super King Beds (72\" x 78\")", value: true },
      { "@type": "LocationFeatureSpecification", name: "SLT Fiber 5G Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dedicated Remote Workspace", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "Hot Water Rain Shower", value: true },
      { "@type": "LocationFeatureSpecification", name: "Kitchenette & Dining", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free On-Site Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "3-Minute Walk to Mount Lavinia Beach", value: true },
    ],
    containsPlace: {
      "@type": "Accommodation",
      name: "Tidal Heaven 2-Bedroom Coastal Apartment & Super King Suites",
      description:
        "2-bedroom coastal apartment with 2 Super King beds (72\" x 78\"), AC, SLT Fiber 5G Wi-Fi, dedicated workspace, kitchen, lounge, and hot water rain shower — bookable as a full apartment (up to 4 guests) or individual Super King suites.",
      numberOfBedrooms: 2,
      numberOfBathroomsTotal: 1,
      occupancy: {
        "@type": "QuantitativeValue",
        value: 4,
        maxValue: 4,
      },
      bed: {
        "@type": "BedDetails",
        typeOfBed: "Super King",
        numberOfBeds: 2,
      },
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "2 Super King Beds (72\" x 78\")", value: true },
        { "@type": "LocationFeatureSpecification", name: "SLT Fiber 5G Wi-Fi", value: true },
        { "@type": "LocationFeatureSpecification", name: "Dedicated Remote Workspace", value: true },
        { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
        { "@type": "LocationFeatureSpecification", name: "Private Lounge & Kitchenette", value: true },
        { "@type": "LocationFeatureSpecification", name: "Free On-Site Parking", value: true },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: GUEST_TESTIMONIALS.length,
      bestRating: "5",
      worstRating: "1",
    },
    review: GUEST_TESTIMONIALS.map((t, idx) => ({
      "@type": "Review",
      datePublished: reviewDates[idx] || "2026-11-01",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
      author: {
        "@type": "Person",
        name: t.author,
      },
      reviewBody: t.quote,
    })),
  };

  const faqSchema = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQ_ITEMS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [websiteSchema, lodgingSchema, faqSchema],
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
