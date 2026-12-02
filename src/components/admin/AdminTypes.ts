export type AdminTab = "bookings" | "ical" | "rooms" | "gallery" | "places" | "content";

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

export interface SiteSettings {
  usdToLkrRate: number;
  longStayDiscounts: Array<{ minNights: number; percent: number; label: string }>;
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

import { uploadImageAction } from "@/app/actions/admin";

export async function uploadSectionImage(
  file: File,
  oldSrc?: string
): Promise<string | null> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("addToGallery", "false");
  if (oldSrc) fd.append("oldSrc", oldSrc);
  const res = await uploadImageAction(fd);
  return res.ok && res.src ? res.src : null;
}
