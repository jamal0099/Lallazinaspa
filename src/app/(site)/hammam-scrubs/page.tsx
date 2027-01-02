import { BookingSection } from "@/components/page/booking-section";
import { NicheHeader } from "@/components/page/niche-header";
import { ScrubList } from "@/components/treatments/scrub-list";
import { getPage, getScrubs } from "@/lib/data";
import { fixedPageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => fixedPageMetadata("hammam-scrubs");

export default async function ScrubsPage() {
  const [page, scrubs] = await Promise.all([getPage("hammam-scrubs"), getScrubs()]);
  return (
    <main id="main">
      <NicheHeader trail={[{ label: "Scrubs and clays", href: "/hammam-scrubs/" }]} heading={page.heading} intro={page.intro} image={page.image} />
      <div className="wrap py-section">
        <ScrubList scrubs={scrubs} headingLevel="h2" />
      </div>
      <BookingSection />
    </main>
  );
}
