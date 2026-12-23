import {
  FAQ_ITEMS,
  GALLERY_IMAGES,
  PROPERTY_INFO,
  ROOMS,
  type DestinationItem,
  type FaqItem,
} from "@/data/property";

export const SITE_URL = "https://www.tidalheaven.com";
export const SITE_NAME = "Tidal Heaven";
export const SITE_TAGLINE = "Where Cosy Meets the Coast";

export const DEFAULT_OG_IMAGE =
  "https://res.cloudinary.com/e45fjydn/image/upload/w_1200,h_630,c_fill,g_center,q_auto,f_auto/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg";

export const LOGO_URL =
  "https://res.cloudinary.com/e45fjydn/image/upload/v1796205788/tidal-heaven/logo.jpg";

type SeoRoom = {
  id?: string;
  name?: string;
  description?: string;
  priceUsd?: number;
  maxGuests?: number;
  image?: string;
};

type SeoPropertyInfo = {
  name?: string;
  tagline?: string;
  address?: string;
  hostName?: string;
  hostBio?: string;
  hostLanguages?: string;
  hostBackground?: string;
  phone1?: string;
  phone2?: string;
  checkOutTime?: string;
};

function parseLanguages(raw?: string): string[] {
  const source = raw || PROPERTY_INFO.hostLanguages;
  return source
    .split(/,|\band\b/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Photos, FAQs, rooms, and host info come from the database so AI/search engines stay accurate. */
export function buildHomeJsonLd(data: {
  rooms?: SeoRoom[];
  gallery?: Array<{ src?: string }>;
  settings?: {
    propertyInfo?: SeoPropertyInfo;
    faqs?: FaqItem[];
    usdToLkrRate?: number;
  } | null;
}) {
  const info = data.settings?.propertyInfo || PROPERTY_INFO;
  const brandName = info.name || SITE_NAME;
  const tagline = info.tagline || SITE_TAGLINE;
  const hostName = info.hostName || PROPERTY_INFO.hostName;
  const hostBackground = info.hostBackground || PROPERTY_INFO.hostBackground;
  const hostLanguages = parseLanguages(info.hostLanguages);
  const rooms: SeoRoom[] =
    Array.isArray(data.rooms) && data.rooms.length > 0 ? data.rooms : ROOMS;
  const faqs: FaqItem[] =
    Array.isArray(data.settings?.faqs) && data.settings.faqs.length > 0
      ? data.settings.faqs
      : FAQ_ITEMS;

  const prices = rooms
    .map((r) => Number(r.priceUsd))
    .filter((n) => Number.isFinite(n) && n > 0);
  const minPrice = prices.length ? Math.min(...prices) : 30;
  const maxPrice = prices.length ? Math.max(...prices) : 50;

  const phones = [
    data.settings?.propertyInfo?.phone1?.replace(/\s+/g, ""),
    data.settings?.propertyInfo?.phone2?.replace(/\s+/g, ""),
  ].filter((p): p is string => Boolean(p));
  const telephoneList =
    phones.length > 0 ? phones : PROPERTY_INFO.phones.map((p) => p.tel);

  const websiteSchema = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: brandName,
    alternateName: ["Tidal Heaven Mount Lavinia", "Tidal Heaven @ Mount Lavinia"],
    description:
      "Tidal Heaven — Apartments and Suites in Mount Lavinia, Sri Lanka. Warm coastal 2-bedroom apartment and Super King suites 3 minutes from Mount Lavinia Beach.",
    inLanguage: "en",
    publisher: {
      "@id": `${SITE_URL}/#lodging`,
    },
  };

  const webPageSchema = {
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: `${brandName} | Coastal Apartments and Suites in Mount Lavinia`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#lodging` },
    inLanguage: "en",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#faq"],
    },
  };

  const allImages = Array.from(
    new Set(
      [
        DEFAULT_OG_IMAGE,
        ...rooms.map((room) => room.image),
        ...(data.gallery?.length ? data.gallery : GALLERY_IMAGES).map(
          (img) => img.src
        ),
      ].filter(Boolean)
    )
  );

  const hostSchema = {
    "@type": "Person",
    "@id": `${SITE_URL}/#host`,
    name: hostName,
    jobTitle: "Property Host",
    description: hostBackground,
    knowsLanguage: hostLanguages,
    worksFor: { "@id": `${SITE_URL}/#lodging` },
  };

  const lodgingSchema = {
    "@type": ["LodgingBusiness", "VacationRental"],
    "@id": `${SITE_URL}/#lodging`,
    identifier: "tidal-heaven-mount-lavinia",
    additionalType: "Apartment",
    name: brandName,
    alternateName: "Tidal Heaven @ Mount Lavinia",
    url: SITE_URL,
    logo: LOGO_URL,
    image: allImages,
    description:
      "Warm, peaceful coastal Apartments and Suites in Mount Lavinia, Sri Lanka (2B Peiris Road). 3 minutes from Mount Lavinia Beach with Super King beds, SLT Fiber 5G Wi-Fi, dedicated workspace, AC, kitchen, and free parking.",
    slogan: tagline,
    telephone: telephoneList,
    priceRange: `$${minPrice} - $${maxPrice}`,
    currenciesAccepted: "USD, LKR",
    checkoutTime: "11:00",
    numberOfRooms: 2,
    petsAllowed: false,
    availableLanguage: hostLanguages,
    founder: { "@id": `${SITE_URL}/#host` },
    areaServed: [
      { "@type": "City", name: "Mount Lavinia" },
      { "@type": "City", name: "Dehiwala-Mount Lavinia" },
      { "@type": "City", name: "Colombo" },
      { "@type": "Country", name: "Sri Lanka" },
    ],
    knowsAbout: [
      "Mount Lavinia Beach accommodation",
      "Coastal apartments in Sri Lanka",
      "Super King suites in Mount Lavinia",
      "Remote work stays near Colombo",
      "Direct booking holiday apartments",
    ],
    contactPoint: telephoneList.map((tel) => ({
      "@type": "ContactPoint",
      telephone: tel,
      contactType: "reservations",
      availableLanguage: hostLanguages,
      areaServed: "LK",
    })),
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
      { "@type": "LocationFeatureSpecification", name: 'Super King Beds (72" x 78")', value: true },
      { "@type": "LocationFeatureSpecification", name: "SLT Fiber 5G Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dedicated Remote Workspace", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "Hot Water Rain Shower", value: true },
      { "@type": "LocationFeatureSpecification", name: "Kitchenette & Dining", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free On-Site Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "3-Minute Walk to Mount Lavinia Beach", value: true },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Rooms & Suites",
      itemListElement: rooms
        .filter((r) => r.name && r.id)
        .map((room) => ({
          "@type": "Offer",
          name: room.name,
          description: room.description,
          url: `${SITE_URL}/booking?room=${room.id}`,
          price: Number(room.priceUsd) || minPrice,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          itemOffered: {
            "@type": "Accommodation",
            name: room.name,
            occupancy: {
              "@type": "QuantitativeValue",
              maxValue: Number(room.maxGuests) || 2,
            },
          },
        })),
    },
    containsPlace: {
      "@type": "Accommodation",
      name: "Tidal Heaven 2-Bedroom Coastal Apartment & Super King Suites",
      description:
        '2-bedroom coastal apartment with 2 Super King beds (72" x 78"), AC, SLT Fiber 5G Wi-Fi, dedicated workspace, kitchen, lounge, and hot water rain shower — bookable as a full apartment (up to 4 guests) or individual Super King suites.',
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
        { "@type": "LocationFeatureSpecification", name: '2 Super King Beds (72" x 78")', value: true },
        { "@type": "LocationFeatureSpecification", name: "SLT Fiber 5G Wi-Fi", value: true },
        { "@type": "LocationFeatureSpecification", name: "Dedicated Remote Workspace", value: true },
        { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
        { "@type": "LocationFeatureSpecification", name: "Private Lounge & Kitchenette", value: true },
        { "@type": "LocationFeatureSpecification", name: "Free On-Site Parking", value: true },
      ],
    },
  };

  const faqSchema = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: faqs.map((faq) => ({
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
    "@graph": [websiteSchema, webPageSchema, hostSchema, lodgingSchema, faqSchema],
  };
}

export function buildBookingJsonLd(rooms: SeoRoom[]) {
  const validRooms = (rooms?.length ? rooms : ROOMS).filter(
    (r) => r.name && r.id
  );
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/booking#webpage`,
    url: `${SITE_URL}/booking`,
    name: `Book Your Stay | ${SITE_NAME}`,
    description:
      "Check live availability and book directly at Tidal Heaven in Mount Lavinia, Sri Lanka with automatic USD & LKR pricing and long-stay discounts.",
    mainEntity: {
      "@type": "OfferCatalog",
      name: `${SITE_NAME} Direct Booking Options`,
      itemListElement: validRooms.map((room) => ({
        "@type": "Offer",
        name: room.name,
        description: room.description,
        url: `${SITE_URL}/booking?room=${room.id}`,
        price: Number(room.priceUsd) || 30,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      })),
    },
  };
}

export function buildPlacesJsonLd(destinations: DestinationItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/places#destinations`,
    name: `Places to Visit Near ${SITE_NAME}, Mount Lavinia`,
    itemListElement: destinations.map((dest, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "TouristAttraction",
        name: dest.name,
        description: `${dest.distance} from ${SITE_NAME}. ${dest.description}`,
        image: dest.image,
      },
    })),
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
