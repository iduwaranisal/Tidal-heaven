import HomeClient from "@/components/HomeClient";
import { getSiteDataAction } from "@/app/actions/public";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialData = await getSiteDataAction();
  return <HomeClient initialData={initialData} />;
}
