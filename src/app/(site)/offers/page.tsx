import { BookingSection } from "@/components/page/booking-section";
import { PageHeader } from "@/components/page/page-header";
import { PriceNow } from "@/components/pricing/price-now";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { offerMessage, whatsappUrl } from "@/lib/booking";
import { getCurrentOffers, getPage, getSettings } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { fixedPageMetadata } from "@/lib/page-meta";
import { cn } from "@/lib/utils";

export const generateMetadata = () => fixedPageMetadata("offers");

export default async function OffersPage() {
  const [page, offers, settings] = await Promise.all([getPage("offers"), getCurrentOffers(), getSettings()]);
  return (
    <main id="main">
      <PageHeader trail={[{ label: "Offers", href: "/offers/" }]} heading={page.heading} intro={offers.length ? page.intro : null} />
      <div className="wrap pb-section">
        {offers.length === 0 && (
          <div>
            <p className="max-w-[44ch] text-lead text-ink-soft">No offers are running at the moment. Our packages bring treatments together at one price.</p>
            <ButtonLink href="/lalla-zina-packages/" variant="outline" className="mt-8">See the packages</ButtonLink>
          </div>
        )}
        <ul className="grid gap-y-16 lg:gap-y-24">
          {offers.map((offer, i) => (
            <li key={offer.slug} className="grid items-center gap-x-16 gap-y-7 md:grid-cols-2">
              {offer.image && (
                <Photo
                  image={offer.image}
                  sizes="(min-width: 768px) 45vw, 90vw"
                  preload={i === 0}
                  className={cn("aspect-[5/4] w-full object-cover", i % 2 === 1 && "md:order-2")}
                />
              )}
              <div>
                <h2 className="text-title">{offer.title}</h2>
                {offer.price != null && <PriceNow price={offer.price} priceBefore={offer.priceBefore} className="mt-5 text-bronze" />}
                <p className="mt-4 max-w-[44ch] text-lead text-ink-soft">{offer.text}</p>
                {offer.endsOn && <p className="mt-3 font-medium">Until {formatDate(offer.endsOn)}</p>}
                <ButtonLink href={whatsappUrl(settings.whatsapp, offerMessage(offer.title))} variant={i === 0 ? "gold" : "outline"} className="mt-7">
                  <span>Book this offer<span className="sr-only">: {offer.title}, on WhatsApp</span></span>
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>
        {offers.length > 0 && <p className="mt-14 text-[0.9375rem] text-ink-soft">{settings.vatNote}</p>}
      </div>
      <BookingSection />
    </main>
  );
}
