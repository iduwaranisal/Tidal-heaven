import HomeClient from "@/components/HomeClient";
import { getSiteDataAction } from "@/app/actions/public";
import { buildHomeJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialData = await getSiteDataAction();
  const jsonLd = buildHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient initialData={initialData} />
    </>
  );
}
