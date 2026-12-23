import type { Metadata } from "next";
import PlacesClient from "@/components/PlacesClient";
import { getSiteDataAction } from "@/app/actions/public";
import {
  buildBreadcrumbJsonLd,
  buildPlacesJsonLd,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import { ALL_DESTINATIONS } from "@/data/property";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Places to Visit in Mount Lavinia & Colombo",
  description:
    "Explore Mount Lavinia Beach, Mount Lavinia Hotel, Dehiwala Zoo, Port City Colombo, Bellanwila Wetland Park, and beachfront seafood dining near Tidal Heaven.",
  alternates: {
    canonical: "/places",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/places`,
    siteName: SITE_NAME,
    title: `Places to Visit Near ${SITE_NAME} | Mount Lavinia & Colombo`,
    description:
      "Discover beaches, heritage landmarks, coastal train rides, and seafood dining minutes from Tidal Heaven in Mount Lavinia.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Places to Visit Near Tidal Heaven Mount Lavinia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Places to Visit Near ${SITE_NAME}`,
    description:
      "Discover beaches, heritage landmarks, coastal train rides, and seafood dining minutes from Tidal Heaven in Mount Lavinia.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function PlacesPage() {
  const initialData = await getSiteDataAction();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: SITE_NAME, url: SITE_URL },
    { name: "Places to Visit", url: `${SITE_URL}/places` },
  ]);
  const placesJsonLd = buildPlacesJsonLd(
    Array.isArray(initialData?.destinations) && initialData.destinations.length > 0
      ? initialData.destinations
      : ALL_DESTINATIONS
  );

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
          __html: JSON.stringify(placesJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PlacesClient initialData={initialData} />
    </>
  );
}
