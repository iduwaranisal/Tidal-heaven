export type AdminTab = "bookings" | "calendar" | "ical" | "rooms" | "gallery" | "places" | "content";

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface PropertyInfoSettings {
  name: string;
  subtitle: string;
  tagline: string;
  shortAddress: string;
  address: string;
  heroDescription: string;
  hostName: string;
  hostBio: string;
  hostLanguages: string;
  hostBackground: string;
  phone1: string;
  phone2: string;
  wifiName: string;
  checkOutTime: string;
}

export interface Booking {
  _id: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  guestName: string;
  guestPhone: string;
  specialNotes?: string;
  totalUsd: number;
  source: string;
  status: string;
}

export interface Room {
  id: string;
  name: string;
  priceUsd: number;
  tagline: string;
  description: string;
  maxGuests: number;
  image?: string;
  gallery?: string[];
  highlights?: string[];
}

import type { LongStayDiscountTier } from "@/data/property";

export type { LongStayDiscountTier };

export interface SiteSettings {
  usdToLkrRate: number;
  longStayDiscounts: LongStayDiscountTier[];
  hostEmail: string;
  heroImage?: string;
  hostImage?: string;
  logoImage?: string;
  aboutImage1?: string;
  aboutImage2?: string;
  icalImports: Record<string, string | string[]>;
  propertyInfo?: PropertyInfoSettings;
  faqs?: FaqEntry[];
}

export interface GalleryItem {
  _id: string;
  src: string;
  title: string;
  category: string;
}

export interface DestinationItem {
  _id: string;
  id: string;
  name: string;
  distance: string;
  category: string;
  description: string;
  image: string;
}

export interface ReviewItem {
  _id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  source?: string;
  status?: string;
}

export interface Closure {
  _id: string;
  roomId: string;
  /** First closed night. */
  startDate: string;
  /** The day the room reopens (not itself closed). */
  endDate: string;
  reason?: string;
}
