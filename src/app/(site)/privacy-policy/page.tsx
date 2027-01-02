import { PageHeader } from "@/components/page/page-header";
import { RichText } from "@/components/ui/rich-text";
import { getPage } from "@/lib/data";
import { fixedPageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => fixedPageMetadata("privacy-policy");

export default async function PrivacyPage() {
  const page = await getPage("privacy-policy");
  return (
    <main id="main">
      <PageHeader trail={[{ label: "Privacy policy", href: "/privacy-policy/" }]} heading={page.heading} intro={page.intro} />
      <div className="wrap pb-section">
        <RichText value={page.body} className="text-[1.0625rem]" />
      </div>
    </main>
  );
}
