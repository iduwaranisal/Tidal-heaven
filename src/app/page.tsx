import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { getSiteDataAction } from "@/app/actions/public";
import { buildHomeJsonLd } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const initialData = await getSiteDataAction();
  const jsonLd = buildHomeJsonLd(initialData);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <HomeClient initialData={initialData} />
    </>
  );
}
