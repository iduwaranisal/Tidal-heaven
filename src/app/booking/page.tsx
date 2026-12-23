import type { Metadata } from "next";
import BookingClient from "@/components/BookingClient";
import { getSiteDataAction, getBlockedDatesAction } from "@/app/actions/public";
import {
  buildBookingJsonLd,
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description:
    "Check live availability and book your stay directly at Tidal Heaven in Mount Lavinia, Sri Lanka. Choose the 2 Bedroom Full Apartment or Superior King Suites with weekly and monthly discounts.",
  alternates: {
    canonical: "/booking",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/booking`,
    siteName: SITE_NAME,
    title: `Book Your Stay | ${SITE_NAME}`,
    description:
      "Check live availability and reserve your coastal apartment or Super King suite at Tidal Heaven, Mount Lavinia.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Book Your Stay at Tidal Heaven Mount Lavinia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Book Your Stay | ${SITE_NAME}`,
    description:
      "Check live availability and reserve your coastal apartment or Super King suite at Tidal Heaven, Mount Lavinia.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function BookingPage() {
  const [initialData, aptBlocked, r1Blocked, r2Blocked] = await Promise.all([
    getSiteDataAction(),
    getBlockedDatesAction("two-bedroom-full-apartment"),
    getBlockedDatesAction("superior-king-room-1"),
    getBlockedDatesAction("superior-king-room-2"),
  ]);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: SITE_NAME, url: SITE_URL },
    { name: "Book Your Stay", url: `${SITE_URL}/booking` },
  ]);
  const bookingJsonLd = buildBookingJsonLd(initialData?.rooms || []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bookingJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BookingClient
        initialData={initialData}
        initialBlockedByRoom={{
          "two-bedroom-full-apartment": aptBlocked,
          "superior-king-room-1": r1Blocked,
          "superior-king-room-2": r2Blocked,
        }}
      />
    </>
  );
}
