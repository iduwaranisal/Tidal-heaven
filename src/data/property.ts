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
  name: "Tidal Haven",
  subtitle: "Mount Lavinia, Sri Lanka",
  tagline: "Where Cozy Meets the Coast",
  address: "Tidal Haven, 2B Peiris Road, Mount Lavinia, Sri Lanka",
  shortAddress: "2B Peiris Road, Mount Lavinia",
  hostName: "Chanaka",
  hostImage: "/images/host-chanaka.jpg",
  hostBio:
    "I live in the house directly opposite Tidal Haven, so I am always right across the street to welcome you, share local dining tips or help with anything you need during your stay.",
  phones: [
    { display: "077 944 9555", raw: "94779449555", tel: "+94779449555" },
    { display: "077 369 9555", raw: "94773699555", tel: "+94773699555" },
  ],
  wifiName: "SLT fiber 5G",
  checkOutTime: "Strictly by 10:00 AM",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Tidal+Heaven+%40+Mount+Lavinia,+2B+Peiris+Rd,+Mount+Lavinia&t=&z=17&ie=UTF8&iwloc=&output=embed",
  googleMapsLink:
    "https://www.google.com/maps/place/Tidal+Heaven+@+Mount+Lavinia,+2B+Peiris+Rd,+Dehiwala-Mount+Lavinia+10370/data=!4m2!3m1!1s0x3ae25be6b0ee4731:0x6fe69bdfe144505a",
};

export const SHARED_BATHROOM_NOTE =
  "For individual room bookings, the shared bathroom is thoughtfully designed with 3 separate zones (Shower, Vanity Area and Toilet) with independent access — allowing up to three guests to use them simultaneously without any interruption.";

export const ROOMS: RoomOption[] = [
  {
    id: "two-bedroom-full-apartment",
    name: "2 Bedroom Full Apartment",
    priceUsd: 50,
    accessLabel: "Exclusive Full Access",
    tagline: "Private full apartment for families and friends",
    beds: ['2 Super King Beds (6 × 6.5 ft / 72" × 78")'],
    maxGuests: 4,
    sizeNote: "Full Apartment • Exclusive Access • 2 Bedrooms • Lounge & Kitchen",
    description:
      "Enjoy exclusive, private access to the entire apartment for up to 4 guests. Features two Super King bedrooms, air conditioning, a lounge and sitting area, a dedicated workspace with international sockets, a clean kitchen and a 3-zone hot water bathroom.",
    image: "/images/lounge-workspace.jpeg",
    gallery: [
      "/images/lounge-workspace.jpeg",
      "/images/bedroom-1-main.jpeg",
      "/images/bedroom-2-main.jpeg",
      "/images/kitchenette-window.jpeg",
      "/images/bathroom-shower.jpeg",
    ],
    highlights: [
      '2 Super King Beds (6 × 6.5 ft / 72" × 78")',
      "Exclusive use of all facilities (up to 4 guests)",
      "Air conditioning in both rooms",
      "SLT Fiber 5G & dedicated workspace",
      "Private lounge, sitting area & kitchen",
      "Free on-site parking",
    ],
  },
  {
    id: "superior-king-room-1",
    name: "Superior King Room 1",
    priceUsd: 30,
    accessLabel: "Shared Facilities",
    tagline: "Spacious Super King suite for couples and solo travelers",
    beds: ['1 Super King Bed (6 × 6.5 ft / 72" × 78")'],
    maxGuests: 2,
    sizeNote: "Super King Bed • Shared Lounge, Kitchen, Workspace & Bathroom",
    description:
      "A peaceful, cozy bedroom made for up to 2 guests with a plush Super King Bed, light tropical sheets, air conditioning, ceiling fan and wardrobe. Includes shared access to the dedicated workspace, kitchen, lounge, sitting area and 3-zone bathroom.",
    image: "/images/bedroom-1-main.jpeg",
    gallery: [
      "/images/bedroom-1-main.jpeg",
      "/images/bedroom-1-wide.jpeg",
      "/images/vanity-1.jpeg",
      "/images/bathroom-vanity.jpeg",
    ],
    highlights: [
      '1 Super King Bed (6 × 6.5 ft / 72" × 78")',
      "Shared Dedicated Workspace & SLT Fiber 5G",
      "Shared Kitchen, Lounge & Sitting Area",
      "Shared 3-zone bathroom (Shower, Vanity & Toilet)",
      "Air conditioning & ceiling fan",
      "3 minutes to Mount Lavinia Beach",
    ],
  },
  {
    id: "superior-king-room-2",
    name: "Superior King Room 2",
    priceUsd: 30,
    accessLabel: "Shared Facilities",
    tagline: "Bright Super King suite with warm coastal comfort",
    beds: ['1 Super King Bed (6 × 6.5 ft / 72" × 78")'],
    maxGuests: 2,
    sizeNote: "Super King Bed • Shared Lounge, Kitchen, Workspace & Bathroom",
    description:
      "A restful suite for up to 2 guests featuring a comfortable Super King Bed, light tropical sheets, air conditioning, ceiling fan, vanity mirror and wardrobe. Includes shared access to the dedicated workspace, kitchen, lounge, sitting area and 3-zone bathroom.",
    image: "/images/bedroom-2-main.jpeg",
    gallery: [
      "/images/bedroom-2-main.jpeg",
      "/images/vanity-2.jpeg",
      "/images/bedroom-2-angle.jpeg",
      "/images/bathroom-vanity.jpeg",
    ],
    highlights: [
      '1 Super King Bed (6 × 6.5 ft / 72" × 78")',
      "Shared Dedicated Workspace & SLT Fiber 5G",
      "Shared Kitchen, Lounge & Sitting Area",
      "Shared 3-zone bathroom (Shower, Vanity & Toilet)",
      "Air conditioning & ceiling fan",
      "3 minutes to Mount Lavinia Beach",
    ],
  },
];

export const GALLERY_IMAGES = [
  {
    src: "/images/bedroom-1-wide.jpeg",
    title: "Superior King Room 1",
    category: "Bedrooms",
  },
  {
    src: "/images/bedroom-2-main.jpeg",
    title: "Superior King Room 2",
    category: "Bedrooms",
  },
  {
    src: "/images/lounge-workspace.jpeg",
    title: "Lounge & Work Bar",
    category: "Living",
  },
  {
    src: "/images/workspace-bar.jpeg",
    title: "Dedicated Workspace",
    category: "Living",
  },
  {
    src: "/images/kitchenette-window.jpeg",
    title: "Bright Kitchenette",
    category: "Kitchen",
  },
  {
    src: "/images/kitchenette-fridge.jpeg",
    title: "Breakfast Corner",
    category: "Kitchen",
  },
  {
    src: "/images/bathroom-shower.jpeg",
    title: "Rain Shower Zone",
    category: "Bathroom",
  },
  {
    src: "/images/bathroom-vanity.jpeg",
    title: "Separate Vanity Area",
    category: "Bathroom",
  },
  {
    src: "/images/bathroom-wc.jpeg",
    title: "Separate Commode & LED Niche",
    category: "Bathroom",
  },
  {
    src: "/images/exterior-entrance.jpeg",
    title: "Private Entrance",
    category: "Exterior",
  },
  {
    src: "/images/balcony-nook.jpeg",
    title: "Coffee & Bar Corner",
    category: "Living",
  },
  {
    src: "/images/led-mirror-hall.jpeg",
    title: "Hallway",
    category: "Exterior",
  },
  {
    src: "/images/ocean-painting.jpeg",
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
      "Family Baker and Casserole Restaurant are next door for morning coffee, pastries, lunch or dinner.",
  },
  {
    title: "Easy Transport",
    distance: "10m to Galle Road",
    description:
      "Main Galle Road is steps away for TukTuks, buses, Uber and PickMe rides.",
  },
  {
    title: "Banks & Supermarkets",
    distance: "50 meters to 1 km",
    description:
      "Commercial Bank, NTB and DFCC ATMs are right across the road, plus Cargills, Keells, Glomark, Barista and Burger King nearby.",
  },
];

export const TOURISM_DESTINATIONS: DestinationItem[] = [
  {
    id: "mount-lavinia-beach",
    name: "Mount Lavinia Beach",
    distance: "3 min walk (300m)",
    category: "Beach & Sunset",
    description:
      "Walk down Beach Road for golden sand, calm waves and sunset drinks by the ocean.",
    image: "/images/destinations/mount-lavinia-beach.jpg",
  },
  {
    id: "mount-lavinia-hotel",
    name: "Mount Lavinia Hotel",
    distance: "Within 1 km",
    category: "Heritage",
    description:
      "Visit the famous oceanfront heritage hotel for sunset tea and sea views.",
    image: "/images/destinations/mount-lavinia-hotel.jpg",
  },
  {
    id: "dehiwala-zoo",
    name: "Dehiwala Zoo",
    distance: "3 km away",
    category: "Family Visit",
    description:
      "A quick TukTuk ride takes you to the shaded walkways and wildlife at Dehiwala Zoological Gardens.",
    image: "/images/destinations/dehiwala-zoo.jpg",
  },
  {
    id: "bellanwila-wetland",
    name: "Bellanwila Wetland Park",
    distance: "Short TukTuk ride",
    category: "Nature Walk",
    description:
      "A quiet lakeside park for peaceful evening walks and birdwatching.",
    image: "/images/destinations/bellanwila-wetland.jpg",
  },
  {
    id: "coastal-train",
    name: "Coastal Railway Stations",
    distance: "Within 2 km",
    category: "Scenic Ride",
    description:
      "Catch the coastal train from Mount Lavinia or Dehiwala station for ocean views into Colombo or Galle.",
    image: "/images/destinations/coastal-train.jpg",
  },
  {
    id: "colombo-dining",
    name: "Beachfront Seafood",
    distance: "300m away",
    category: "Dining",
    description:
      "Enjoy fresh grilled seafood and relaxed dinners right on the sand along Beach Road.",
    image: "/images/destinations/beachfront-seafood.jpg",
  },
];

export const ALL_DESTINATIONS: DestinationItem[] = [
  ...TOURISM_DESTINATIONS,
  {
    id: "bellanwila-rajamaha-viharaya",
    name: "Bellanwila Rajamaha Viharaya",
    distance: "10–15 min TukTuk ride",
    category: "Culture & Heritage",
    description:
      "One of Sri Lanka's most revered Buddhist temples, renowned for its sacred Bodhi tree, serene murals and vibrant annual Esala Perahera.",
    image: "/images/destinations/bellanwila-wetland.jpg",
    highlights: ["Sacred Bodhi Tree", "Peaceful Temple Grounds", "Cultural Murals"],
  },
  {
    id: "nedimala-sri-pushparama",
    name: "Galle Face Green & Colombo Fort",
    distance: "20–25 min by train or car",
    category: "City & Oceanfront",
    description:
      "Take the scenic coastal train or a quick ride north to experience Colombo's iconic oceanfront promenade, street food and colonial architecture.",
    image: "/images/destinations/coastal-train.jpg",
    highlights: ["Sunset Promenade", "Street Food", "Historic Architecture"],
  },
];

export const GUEST_TESTIMONIALS = [
  {
    quote:
      "Very clean apartment and only a 3 minute walk to the beach. The 5G Wi-Fi and desk setup worked great for our remote work week.",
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
    question: "How is the shared bathroom arranged when booking a single room?",
    answer:
      "When booking Superior King Room 1 or Superior King Room 2 individually, the bathroom is shared, but the Shower, Vanity Area and Toilet are built as 3 separate zones with independent access — so three guests can use them at the same time without waiting.",
  },
  {
    question: "How fast is the Wi-Fi and can I work from the apartment?",
    answer:
      "Yes, we have SLT Fiber 5G Wi-Fi throughout the apartment. There is a dedicated workspace with international power strips under the desk. You can also request a monitor connection or rent a laptop for an extra fee and security deposit.",
  },
  {
    question: "Are bath towels and toiletries provided?",
    answer:
      "We provide a starter set of toiletries when you arrive, though we do not restock mid-stay items like extra toilet paper or toothpaste. Please bring your own bath towels, as bath towels are not provided. Super King Beds have light sheets suited for Sri Lanka's warm weather.",
  },
  {
    question: "How do the AC and hot water geyser work?",
    answer:
      "AC remotes are inside each room. We recommend setting it between 22°C and 24°C with doors and windows closed, and turning off AC and lights when you go out. The bathroom geyser switch is outside the bathroom door with a red light. Turn it on before your shower and off right after.",
  },
  {
    question: "What time is check out and how do I return the keys?",
    answer:
      "Check out is strictly by 10:00 AM. Before leaving, please switch off the monitor, AC units and lights, drop the keys into the downstairs Key Box and pull the door shut.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes, free on-site parking is available for guests.",
  },
  {
    question: "How close is the beach and public transport?",
    answer:
      "Mount Lavinia Beach is a 3 minute walk (300m) down Beach Road. Main Galle Road is 10 to 20 meters away for TukTuks, buses, Uber and PickMe. Mount Lavinia and Dehiwala train stations are within 2 km.",
  },
];
