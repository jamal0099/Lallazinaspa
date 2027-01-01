import { Reasons } from "@/components/home/reasons";
import { Reviews } from "@/components/home/reviews";
import { BookingSection } from "@/components/page/booking-section";
import { NicheHeader } from "@/components/page/niche-header";
import { ButtonLink } from "@/components/ui/button";
import { RichText } from "@/components/ui/rich-text";
import { getHomepage, getPage, getReviews, getSettings } from "@/lib/data";
import { fixedPageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => fixedPageMetadata("about");

export default async function AboutPage() {
  const [page, home, reviews, settings] = await Promise.all([getPage("about"), getHomepage(), getReviews(), getSettings()]);
  return (
    <main id="main">
      <NicheHeader trail={[{ label: "About us", href: "/about/" }]} heading={page.heading} intro={page.intro} image={page.image} />
      <section className="wrap py-section">
        <RichText value={page.body} className="lg:ml-[calc(100%/12*3)]" />
        <ButtonLink href="/gallery/" variant="quiet" className="mt-9 text-bronze decoration-bronze lg:ml-[calc(100%/12*3)]">
          See inside the spa
        </ButtonLink>
      </section>
      <Reviews content={home.reviews} reviews={reviews} settings={settings} />
      <Reasons reasons={home.reasons} />
      <BookingSection />
    </main>
  );
}
