import { WhatsappIcon } from "@/components/brand/social-icons";
import { BookingSection } from "@/components/page/booking-section";
import { NicheHeader } from "@/components/page/niche-header";
import { PackageCard } from "@/components/pricing/package-card";
import { ScrubList } from "@/components/treatments/scrub-list";
import { TreatmentCard } from "@/components/treatments/treatment-card";
import { ButtonLink } from "@/components/ui/button";
import { pathTo } from "@/config/routes";
import { treatmentMessage, whatsappUrl } from "@/lib/booking";
import { getHomepage, getPackages, getPage, getScrubs, getSettings, getTreatments } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/content";

export async function CategoryView({ category }: { category: Category }) {
  const [settings, home, allTreatments, packages, scrubs, scrubsPage] = await Promise.all([
    getSettings(),
    getHomepage(),
    getTreatments(),
    getPackages(),
    getScrubs(),
    getPage("hammam-scrubs"),
  ]);
  const treatments = allTreatments.filter((t) => t.category.slug === category.slug);
  const featured = packages.filter((p) => p.featured).slice(0, 4);

  return (
    <main id="main">
      <NicheHeader
        trail={[{ label: category.name, href: pathTo(category.slug) }]}
        heading={category.heading}
        intro={category.intro}
        image={category.image}
      >
        <ButtonLink href={whatsappUrl(settings.whatsapp, treatmentMessage(category.name))}>
          <WhatsappIcon className="size-5" />
          Book on WhatsApp
        </ButtonLink>
        <ButtonLink href="/pricing/" variant="quiet">Full price list</ButtonLink>
      </NicheHeader>

      {category.steps.length > 0 && (
        <section className="bg-sand">
          <div className="wrap py-14 lg:py-20">
            {category.stepsHeading && <h2 className="text-[2.125rem] leading-tight">{category.stepsHeading}</h2>}
            <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {category.steps.map((step, i) => (
                <li key={step.title} className="border-t border-ink/25 pt-5">
                  <span aria-hidden="true" className="font-display text-item text-bronze">{i + 1}</span>
                  <h3 className="mt-1 text-item">{step.title}</h3>
                  <p className="mt-2 text-ink-soft">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="wrap py-section">
        <h2 className="text-title">Choose your treatment</h2>
        <div className={cn("mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 sm:gap-y-16 lg:mt-14", treatments.length % 3 === 0 && "lg:grid-cols-3")}>
          {treatments.map((t) => (
            <TreatmentCard key={t.slug} treatment={t} whatsapp={settings.whatsapp} />
          ))}
        </div>
        <p className="mt-10 text-[0.9375rem] text-ink-soft">{settings.vatNote}</p>
      </section>

      {category.showScrubs && scrubs.length > 0 && (
        <section className="bg-sand">
          <div className="wrap py-section">
            <h2 className="text-title">{scrubsPage.heading}</h2>
            <p className="mt-5 mb-12 max-w-[52ch] text-lead text-ink-soft">{scrubsPage.intro}</p>
            <ScrubList scrubs={scrubs.slice(0, 4)} />
            <ButtonLink href="/hammam-scrubs/" variant="quiet" className="mt-10 text-bronze decoration-bronze">
              See all scrubs and clays
            </ButtonLink>
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section className="on-black bg-black text-ivory">
          <div className="wrap pt-section pb-10">
            <h2 className="text-title">{home.packages.heading}</h2>
            <p className="mt-5 max-w-[44ch] text-lead text-sand">{home.packages.text}</p>
            <ul className={cn("mt-12 grid gap-x-7 gap-y-10 sm:grid-cols-2", featured.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3")}>
              {featured.map((p) => (
                <PackageCard key={p.slug} spaPackage={p} whatsapp={settings.whatsapp} />
              ))}
            </ul>
            <ButtonLink href="/lalla-zina-packages/" variant="quiet" className="mt-9">See all packages</ButtonLink>
          </div>
        </section>
      )}

      <BookingSection initial={treatments[0]?.name} />
    </main>
  );
}
