import { NotFoundContent } from "@/components/page/not-found-content";
import { getSettings } from "@/lib/data";

export default async function NotFound() {
  return <NotFoundContent settings={await getSettings()} />;
}
