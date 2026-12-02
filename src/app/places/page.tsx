import PlacesClient from "@/components/PlacesClient";
import { getSiteDataAction } from "@/app/actions/public";

export const dynamic = "force-dynamic";

export default async function PlacesPage() {
  const initialData = await getSiteDataAction();
  return <PlacesClient initialData={initialData} />;
}
