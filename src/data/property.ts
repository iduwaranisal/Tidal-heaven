export interface RoomOption {
  id: string;
  name: string;
  priceUsd: number;
  accessLabel: string;
  tagline: string;
  beds: string[];
  maxGuests: number;
  sizeNote: string;
  description: string;
  image: string;
  gallery: string[];
  highlights: string[];
}

export interface DestinationItem {
  id: string;
  name: string;
  distance: string;
  category: string;
  description: string;
  image: string;
  highlights?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROPERTY_INFO = {
  name: "Tidal Heaven",
  subtitle: "Mount Lavinia, Sri Lanka",
  tagline: "Where Cosy Meets the Coast",
  address: "Tidal Heaven, 2B Peiris Road, Mount Lavinia, Sri Lanka",
  shortAddress: "2B Peiris Road, Mount Lavinia",
  hostName: "Chanaka",
  hostType: "Private Host",
  hostLanguages: "English, Sinhalese and Tamil",
  hostBackground: "World traveler who lived in the US and Australia",
  hostImage: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205784/tidal-heaven/host-chanaka.jpg",
  hostBio:
    "Hi there! I'm Chanaka, and I'm excited to welcome you to Tidal Heaven in Mount Lavinia. Having lived in both the USA and Australia, I know what makes a stay feel easy and truly like home. I live right across the street, giving you full privacy to relax while knowing I'm just steps away for local beach tips, food spots or a quick fix.",
  phones: [
    { display: "+94 70 303 9555", raw: "94703039555", tel: "+94703039555" },
  ],
  wifiName: "SLT fiber 5G",
  checkOutTime: "Strictly by 11:00 AM",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Tidal+Heaven+%40+Mount+Lavinia,+2B+Peiris+Rd,+Mount+Lavinia&t=&z=17&ie=UTF8&iwloc=&output=embed",
  googleMapsLink:
    "https://www.google.com/maps/place/Tidal+Heaven+@+Mount+Lavinia,+2B+Peiris+Rd,+Dehiwala-Mount+Lavinia+10370/data=!4m2!3m1!1s0x3ae25be6b0ee4731:0x6fe69bdfe144505a",
  facebookUrl: "https://www.facebook.com/profile.php?id=61595235995853",
};

export const SITE_IMAGE_DEFAULTS = {
  logoImage: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205788/tidal-heaven/logo.jpg",
  heroImage: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg",
  hostImage: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205784/tidal-heaven/host-chanaka.jpg",
  aboutImage1: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205782/tidal-heaven/exterior-entrance.jpg",
  aboutImage2: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205765/tidal-heaven/beach-sign.jpg",
};

export type SiteImageField = keyof typeof SITE_IMAGE_DEFAULTS;

export const USD_TO_LKR_RATE = 300;

export function formatLkr(usd: number, rate: number = USD_TO_LKR_RATE): string {
  const safeRate = Number.isFinite(rate) && rate > 0 ? rate : USD_TO_LKR_RATE;
  return `LKR ${Math.round(usd * safeRate).toLocaleString("en-US")}`;
}

export interface LongStayDiscountTier {
  minNights: number;
  percent: number;
  label: string;
  /** Room IDs this discount applies to. Empty or undefined means all rooms & full apartment. */
  roomIds?: string[];
}

export const LONG_STAY_DISCOUNTS: LongStayDiscountTier[] = [
  { minNights: 30, percent: 20, label: "Monthly Stay (30+ nights)", roomIds: [] },
  { minNights: 10, percent: 12, label: "Extended Stay (10+ nights)", roomIds: [] },
  { minNights: 7, percent: 10, label: "Weekly Stay (7+ nights)", roomIds: [] },
];

export function discountAppliesToRoom(
  tier: LongStayDiscountTier,
  roomId?: string
): boolean {
  if (!roomId || !tier.roomIds || tier.roomIds.length === 0) return true;
  return tier.roomIds.includes(roomId);
}

export function getLongStayDiscount(
  nights: number,
  tiers: LongStayDiscountTier[] = LONG_STAY_DISCOUNTS,
  roomId?: string
): LongStayDiscountTier | null {
  const sorted = [...tiers].sort((a, b) => b.minNights - a.minNights);
  return (
    sorted.find(
      (tier) =>
        nights >= tier.minNights &&
        tier.percent > 0 &&
        discountAppliesToRoom(tier, roomId)
    ) ?? null
  );
}

export function formatDiscountScope(
  tier: LongStayDiscountTier,
  rooms: Array<{ id: string; name: string }>
): string {
  if (
    !tier.roomIds ||
    tier.roomIds.length === 0 ||
    tier.roomIds.length === rooms.length
  ) {
    return "All rooms & full apartment";
  }
  const names = tier.roomIds
    .map((id) => rooms.find((r) => r.id === id)?.name)
    .filter((name): name is string => Boolean(name));
  return names.length > 0 ? names.join(", ") : "All rooms & full apartment";
}

export const ROOM_ORDER = [
  "two-bedroom-full-apartment",
  "superior-king-room-1",
  "superior-king-room-2",
] as const;

export function sortRooms<T extends Record<string, unknown>>(rooms: T[]): T[] {
  return [...rooms].sort((a, b) => {
    const idA = typeof a.id === "string" ? a.id : "";
    const idB = typeof b.id === "string" ? b.id : "";
    const idxA = ROOM_ORDER.indexOf(idA as (typeof ROOM_ORDER)[number]);
    const idxB = ROOM_ORDER.indexOf(idB as (typeof ROOM_ORDER)[number]);
    const rankA = idxA === -1 ? ROOM_ORDER.length : idxA;
    const rankB = idxB === -1 ? ROOM_ORDER.length : idxB;
    if (rankA !== rankB) return rankA - rankB;
    return String(a.name || "").localeCompare(String(b.name || ""));
  });
}

export const SHARED_BATHROOM_NOTE =
  "Room 1 and Room 2 share one bathroom, but the Shower, Vanity Area and Toilet each have their own separate door and space. Up to 3 guests can use them at the same time with no waiting.";

export const ROOMS: RoomOption[] = [
  {
    id: "two-bedroom-full-apartment",
    name: "2 Bedroom Full Apartment",
    priceUsd: 50,
    accessLabel: "Exclusive Full Access",
    tagline: "Private full apartment for families and friends",
    beds: ['2 Super King Beds (72" × 78")'],
    maxGuests: 4,
    sizeNote: "Full Apartment • Exclusive Access • 2 Bedrooms • Lounge & Kitchen",
    description:
      "The whole apartment is yours, for up to 4 guests. Includes two Super King bedrooms, AC, a lounge and sitting area, a work desk, a clean kitchen and a hot water bathroom.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205792/tidal-heaven/workspace-bar.jpg",
    gallery: [
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205792/tidal-heaven/workspace-bar.jpg",
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205768/tidal-heaven/bedroom-1-main.jpg",
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205771/tidal-heaven/bedroom-2-main.jpg",
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205786/tidal-heaven/kitchenette-window.jpg",
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205762/tidal-heaven/bathroom-shower.jpg",
    ],
    highlights: [
      '2 Super King Beds (72" × 78")',
      "Private use of the whole apartment (up to 4 guests)",
      "Air conditioning in both rooms",
      "SLT Fiber 5G & work desk",
      "Private lounge, sitting area & kitchen",
      "Free parking at the property",
    ],
  },
  {
    id: "superior-king-room-1",
    name: "Superior King Room 1",
    priceUsd: 30,
    accessLabel: "Shared Facilities",
    tagline: "Cosy Super King room for couples and solo guests",
    beds: ['1 Super King Bed (72" × 78")'],
    maxGuests: 2,
    sizeNote: "Super King Bed • Shared Lounge, Kitchen, Workspace & Bathroom",
    description:
      "A quiet room for up to 2 guests with a soft Super King Bed, comfy mattresses, light sheets, AC, ceiling fan and wardrobe. Includes shared access to the workspace, kitchen, lounge, sitting area and bathroom.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205768/tidal-heaven/bedroom-1-main.jpg",
    gallery: [
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205768/tidal-heaven/bedroom-1-main.jpg",
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205769/tidal-heaven/bedroom-1-wide.jpg",
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205791/tidal-heaven/vanity-1.jpg",
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205764/tidal-heaven/bathroom-vanity.jpg",
    ],
    highlights: [
      '1 Super King Bed (72" × 78")',
      "Shared Dedicated Workspace & SLT Fiber 5G",
      "Shared Kitchen, Lounge & Sitting Area",
      "Shared bathroom (3 separate spaces: Shower, Vanity & Toilet)",
      "Air conditioning & ceiling fan",
      "3 minutes to Mount Lavinia Beach",
    ],
  },
  {
    id: "superior-king-room-2",
    name: "Superior King Room 2",
    priceUsd: 30,
    accessLabel: "Shared Facilities",
    tagline: "Bright Super King room with coastal comfort",
    beds: ['1 Super King Bed (72" × 78")'],
    maxGuests: 2,
    sizeNote: "Super King Bed • Shared Lounge, Kitchen, Workspace & Bathroom",
    description:
      "A bright room for up to 2 guests with a soft Super King Bed, comfy mattresses, light sheets, AC, ceiling fan, mirror and wardrobe. Includes shared access to the workspace, kitchen, lounge, sitting area and bathroom.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205771/tidal-heaven/bedroom-2-main.jpg",
    gallery: [
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205771/tidal-heaven/bedroom-2-main.jpg",
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205792/tidal-heaven/vanity-2.jpg",
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205770/tidal-heaven/bedroom-2-angle.jpg",
      "https://res.cloudinary.com/e45fjydn/image/upload/v1796205764/tidal-heaven/bathroom-vanity.jpg",
    ],
    highlights: [
      '1 Super King Bed (72" × 78")',
      "Shared Dedicated Workspace & SLT Fiber 5G",
      "Shared Kitchen, Lounge & Sitting Area",
      "Shared bathroom (3 separate spaces: Shower, Vanity & Toilet)",
      "Air conditioning & ceiling fan",
      "3 minutes to Mount Lavinia Beach",
    ],
  },
];

export const GALLERY_IMAGES = [
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205769/tidal-heaven/bedroom-1-wide.jpg",
    title: "Superior King Room 1",
    category: "Bedrooms",
  },
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205771/tidal-heaven/bedroom-2-main.jpg",
    title: "Superior King Room 2",
    category: "Bedrooms",
  },
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205792/tidal-heaven/workspace-bar.jpg",
    title: "Dedicated Workspace",
    category: "Living",
  },
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205786/tidal-heaven/kitchenette-window.jpg",
    title: "Bright Kitchenette",
    category: "Kitchen",
  },
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205785/tidal-heaven/kitchenette-fridge.jpg",
    title: "Breakfast Corner",
    category: "Kitchen",
  },
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205762/tidal-heaven/bathroom-shower.jpg",
    title: "Rain Shower Zone",
    category: "Bathroom",
  },
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205764/tidal-heaven/bathroom-vanity.jpg",
    title: "Separate Vanity Area",
    category: "Bathroom",
  },
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205765/tidal-heaven/bathroom-wc.jpg",
    title: "Separate Commode & LED Niche",
    category: "Bathroom",
  },
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205782/tidal-heaven/exterior-entrance.jpg",
    title: "Private Entrance",
    category: "Exterior",
  },
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205760/tidal-heaven/balcony-nook.jpg",
    title: "Coffee & Bar Corner",
    category: "Living",
  },
  {
    src: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205790/tidal-heaven/ocean-painting.jpg",
    title: "Coastal Wall Art",
    category: "Living",
  },
];

export const STEP_OUT_CONVENIENCES = [
  {
    title: "Groceries",
    distance: "Next Door",
    description:
      "Family Super Supermarket is right next door for fresh fruit, snacks and daily essentials.",
  },
  {
    title: "Coffee & Meals",
    distance: "Next Door",
    description:
      "Family Baker and Casserole Restaurant are next door for coffee, pastries, lunch or dinner.",
  },
  {
    title: "Easy Transport",
    distance: "10m to Galle Road",
    description:
      "Galle Road is steps away for TukTuks, buses, Uber and PickMe rides.",
  },
  {
    title: "Banks & Supermarkets",
    distance: "50 meters to 1 km",
    description:
      "Commercial Bank, NTB and DFCC ATMs are across the road, with Cargills, Keells, Glomark, Barista and Burger King nearby.",
  },
];

export const TOURISM_DESTINATIONS: DestinationItem[] = [
  {
    id: "mount-lavinia-beach",
    name: "Mount Lavinia Beach",
    distance: "3 min walk (300m)",
    category: "Beach & Sunset",
    description:
      "Walk down Beach Road for soft golden sand, calm waves and sunset drinks by the sea.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg",
  },
  {
    id: "dehiwala-zoo",
    name: "Dehiwala Zoo",
    distance: "3 km away",
    category: "Family Visit",
    description:
      "A quick TukTuk ride takes you to the shaded paths and animals at Dehiwala Zoo.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205777/tidal-heaven/destinations/dehiwala-zoo.jpg",
  },
  {
    id: "mount-lavinia-hotel",
    name: "Mount Lavinia Hotel",
    distance: "Within 1 km",
    category: "Heritage",
    description:
      "Visit the famous oceanfront hotel for sunset tea and great sea views.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205780/tidal-heaven/destinations/mount-lavinia-hotel.jpg",
  },
  {
    id: "port-city-colombo",
    name: "Port City Colombo",
    distance: "25 min drive",
    category: "Waterfront & Marina",
    description:
      "Explore Colombo's modern oceanfront promenade, marina, dining spots and sunset views along the water.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205781/tidal-heaven/destinations/port-city-colombo.jpg",
  },
  {
    id: "bellanwila-wetland",
    name: "Bellanwila Wetland Park",
    distance: "Short TukTuk ride",
    category: "Nature Walk",
    description:
      "A quiet lakeside park for easy evening walks and birdwatching.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205775/tidal-heaven/destinations/bellanwila-wetland.jpg",
  },
  {
    id: "coastal-train",
    name: "Coastal Railway Stations",
    distance: "Within 2 km",
    category: "Scenic Ride",
    description:
      "Take the coastal train from Mount Lavinia or Dehiwala station for ocean views to Colombo or Galle.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205776/tidal-heaven/destinations/coastal-train.jpg",
  },
  {
    id: "colombo-dining",
    name: "Beachfront Seafood",
    distance: "300m away",
    category: "Dining",
    description:
      "Enjoy fresh grilled seafood and dinner right on the sand along Beach Road.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205773/tidal-heaven/destinations/beachfront-seafood.jpg",
  },
];

export const ALL_DESTINATIONS: DestinationItem[] = [
  ...TOURISM_DESTINATIONS,
  {
    id: "bellanwila-rajamaha-viharaya",
    name: "Bellanwila Rajamaha Viharaya",
    distance: "10 to 15 min TukTuk ride",
    category: "Culture & Heritage",
    description:
      "A famous and peaceful Buddhist temple known for its sacred Bodhi tree, calm grounds and colorful wall paintings.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205773/tidal-heaven/destinations/bellanwila-rajamaha-viharaya.jpg",
    highlights: ["Sacred Bodhi Tree", "Peaceful Temple Grounds", "Wall Paintings"],
  },
  {
    id: "nedimala-sri-pushparama",
    name: "Galle Face Green & Colombo Fort",
    distance: "20 to 25 min by train or car",
    category: "City & Oceanfront",
    description:
      "Take the coastal train or a short drive north to enjoy Colombo's seaside park, street food and old buildings.",
    image: "https://res.cloudinary.com/e45fjydn/image/upload/v1796205778/tidal-heaven/destinations/galle-face-green.jpg",
    highlights: ["Sunset Walk", "Street Food", "Old Colombo"],
  },
];

export const GUEST_TESTIMONIALS = [
  {
    quote:
      "Very clean apartment and only a 3 minute walk to the beach. The 5G Wi-Fi and desk worked great for our remote work week.",
    author: "Amelia & Liam",
    origin: "United Kingdom",
  },
  {
    quote:
      "Having a bakery, supermarket and Galle Road right outside made our stay super easy. Chanaka lives right across the street and was always helpful on WhatsApp.",
    author: "Rohan Perera",
    origin: "Melbourne, Australia",
  },
  {
    quote:
      "Comfortable Super King beds, great hot shower and sunset dinners on the beach just minutes away.",
    author: "Sophie Laurent",
    origin: "France",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How does the shared bathroom work when booking one room?",
    answer:
      "Room 1 and Room 2 share the bathroom, but the Shower, Vanity Area and Toilet are 3 separate spaces with their own doors. Three guests can use them at the same time without waiting.",
  },
  {
    question: "How fast is the Wi-Fi and can I work from the apartment?",
    answer:
      "We have fast SLT Fiber 5G Wi-Fi across the apartment and a work desk with international power sockets. You can also ask for a monitor cable or rent a laptop for a small fee and deposit.",
  },
  {
    question: "Are bath towels and toiletries provided?",
    answer:
      "We give you starter toiletries when you arrive, though we do not refill items like extra toilet paper or toothpaste later. Please bring your own bath towels. Super King Beds come with light sheets.",
  },
  {
    question: "How do the AC and hot water work?",
    answer:
      "AC remotes are in each room. Keep it at 22°C to 24°C with doors closed, and turn off AC and lights when you leave. The hot water switch is outside the bathroom with a red light. Turn it on before your shower and off right after.",
  },
  {
    question: "What time is check out and how do I return the keys?",
    answer:
      "Check out is strictly by 11:00 AM. Please turn off the monitor, AC and lights, drop the keys in the downstairs Key Box and pull the door shut.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes, free parking is available at the property.",
  },
  {
    question: "How close is the beach and public transport?",
    answer:
      "Mount Lavinia Beach is a 3 minute walk (300m) down Beach Road. Galle Road is 10 to 20 meters away for TukTuks, buses, Uber and PickMe. Mount Lavinia and Dehiwala train stations are within 2 km.",
  },
];
