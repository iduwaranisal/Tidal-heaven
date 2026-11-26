export interface RoomOption {
  id: string;
  name: string;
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
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROPERTY_INFO = {
  name: "Tidal Heaven",
  subtitle: "Mount Lavinia, Sri Lanka",
  tagline: "Where cosy meets the coast",
  address: "Tidal Heaven, 2B Peiris Road, Mount Lavinia, Sri Lanka",
  shortAddress: "2B Peiris Road, Mount Lavinia",
  hostName: "Chanaka",
  phones: [
    { display: "077 944 9555", raw: "94779449555", tel: "+94779449555" },
    { display: "077 369 9555", raw: "94773699555", tel: "+94773699555" },
  ],
  wifiName: "SLT fiber 5G",
  checkOutTime: "Strictly by 10:00 AM",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=2B+Peiris+Road,+Mount+Lavinia,+Sri+Lanka&output=embed",
  googleMapsLink:
    "https://www.google.com/maps/search/?api=1&query=2B+Peiris+Road+Mount+Lavinia+Sri+Lanka",
};

export const ROOMS: RoomOption[] = [
  {
    id: "two-bedroom-apartment",
    name: "Two Bedroom Apartment",
    tagline: "Private two bedroom apartment for families and friends",
    beds: ["1 King Bed", "1 King Bed"],
    maxGuests: 4,
    sizeNote: "2 Bedrooms • Lounge & Desk • Kitchenette",
    description:
      "A bright, private apartment for up to 4 guests. Includes two comfortable king bedrooms, air conditioning, a work bar with international sockets, a clean kitchenette, and a modern hot water shower.",
    image: "/images/bedroom-1-main.jpeg",
    gallery: [
      "/images/bedroom-1-main.jpeg",
      "/images/bedroom-2-main.jpeg",
      "/images/lounge-workspace.jpeg",
      "/images/kitchenette-window.jpeg",
      "/images/bathroom-shower.jpeg",
    ],
    highlights: [
      "2 King Beds (up to 4 guests)",
      "Air conditioning in both rooms",
      "SLT Fiber 5G & workspace bar",
      "Monitor connection on request",
      "Kitchenette with fridge & kettle",
      "Free on-site parking",
    ],
  },
  {
    id: "superior-king-room",
    name: "Superior King Room",
    tagline: "Quiet king room for couples and solo travelers",
    beds: ["1 King Bed"],
    maxGuests: 2,
    sizeNote: "1 King Bed • Vanity & Wardrobe • Private Comfort",
    description:
      "A peaceful king room made for up to 2 guests. Comes with a soft king bed, light tropical sheets, air conditioning, ceiling fan, dressing mirror, and fast SLT Fiber 5G Wi-Fi.",
    image: "/images/bedroom-2-main.jpeg",
    gallery: [
      "/images/bedroom-2-main.jpeg",
      "/images/vanity-2.jpeg",
      "/images/bedroom-2-angle.jpeg",
      "/images/bathroom-vanity.jpeg",
    ],
    highlights: [
      "1 King Bed (up to 2 guests)",
      "Air conditioning & ceiling fan",
      "SLT Fiber 5G Wi-Fi",
      "Modern bathroom with hot water",
      "Vanity mirror & wardrobe",
      "3 minutes to Mount Lavinia Beach",
    ],
  },
];

export const GALLERY_IMAGES = [
  {
    src: "/images/bedroom-1-wide.jpeg",
    title: "Master King Bedroom",
    category: "Bedrooms",
  },
  {
    src: "/images/bedroom-2-main.jpeg",
    title: "Superior King Room",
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
    title: "Rain Shower",
    category: "Bathroom",
  },
  {
    src: "/images/bathroom-vanity.jpeg",
    title: "Bathroom Vanity",
    category: "Bathroom",
  },
  {
    src: "/images/exterior-entrance.jpeg",
    title: "Private Entrance",
    category: "Exterior",
  },
  {
    src: "/images/balcony-nook.jpeg",
    title: "Coffee Corner",
    category: "Living",
  },
  {
    src: "/images/hallway-arch.jpeg",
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
    title: "Groceries Next Door",
    distance: "Within 50m",
    description:
      "Family Super Supermarket is right next door for fresh fruit, snacks, and daily items.",
  },
  {
    title: "Coffee & Meals",
    distance: "Within 50m",
    description:
      "Family Baker and Casserole Restaurant are next door for morning coffee, pastries, lunch, or dinner.",
  },
  {
    title: "Easy Transport",
    distance: "10m to Galle Road",
    description:
      "Main Galle Road is steps away for TukTuks, buses, Uber, and PickMe rides.",
  },
  {
    title: "Banks & Supermarkets",
    distance: "200m to 1 km",
    description:
      "Commercial Bank, NTB, and DFCC ATMs, plus Cargills, Keells, Glomark, Barista, and Burger King nearby.",
  },
];

export const TOURISM_DESTINATIONS: DestinationItem[] = [
  {
    id: "mount-lavinia-beach",
    name: "Mount Lavinia Beach",
    distance: "3 min walk (300m)",
    category: "Beach & Sunset",
    description:
      "Walk down Beach Road for golden sand, calm waves, and sunset drinks by the ocean.",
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

export const GUEST_TESTIMONIALS = [
  {
    quote:
      "Very clean apartment and only a 3 minute walk to the beach. The 5G Wi-Fi and desk setup worked great for our remote work week.",
    author: "Amelia & Liam",
    origin: "United Kingdom",
  },
  {
    quote:
      "Having a bakery, supermarket, and Galle Road right outside made our stay super easy. Chanaka was always helpful on WhatsApp.",
    author: "Rohan Perera",
    origin: "Melbourne, Australia",
  },
  {
    quote:
      "Comfortable king beds, great hot shower, and sunset dinners on the beach just minutes away.",
    author: "Sophie Laurent",
    origin: "France",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How fast is the Wi-Fi and can I work from the apartment?",
    answer:
      "Yes, we have SLT Fiber 5G Wi-Fi throughout the apartment. There is a dedicated workspace with international power strips under the desk. You can also request a monitor connection, or rent a laptop for an extra fee and security deposit.",
  },
  {
    question: "Are bath towels and toiletries provided?",
    answer:
      "We provide a starter set of toiletries when you arrive, though we do not restock mid-stay items like extra toilet paper or toothpaste. Please bring your own bath towels, as bath towels are not provided. Beds have light sheets suited for Sri Lanka's warm weather.",
  },
  {
    question: "How do the AC and hot water geyser work?",
    answer:
      "AC remotes are inside each room. We recommend setting it between 22°C and 24°C with doors and windows closed, and turning off AC and lights when you go out. The bathroom geyser switch is outside the bathroom door with a red light. Turn it on before your shower and off right after.",
  },
  {
    question: "What time is check out and how do I return the keys?",
    answer:
      "Check out is strictly by 10:00 AM. Before leaving, please switch off the monitor, AC units, and lights, drop the keys into the downstairs Key Box, and pull the door shut.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes, free on-site parking is available for guests.",
  },
  {
    question: "How close is the beach and public transport?",
    answer:
      "Mount Lavinia Beach is a 3 minute walk (300m) down Beach Road. Main Galle Road is 10 to 20 meters away for TukTuks, buses, Uber, and PickMe. Mount Lavinia and Dehiwala train stations are within 2 km.",
  },
];
