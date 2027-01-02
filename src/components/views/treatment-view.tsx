import { WhatsappIcon } from "@/components/brand/social-icons";
import { BookingSection } from "@/components/page/booking-section";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { TreatmentRows } from "@/components/treatments/treatment-rows";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { RichText } from "@/components/ui/rich-text";
import { pathTo } from "@/config/routes";
import { treatmentMessage, whatsappUrl } from "@/lib/booking";
import { getSettings, getTreatments } from "@/lib/data";
import { formatPrice, optionKey } from "@/lib/format";
import { treatmentData } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import type { Treatment } from "@/types/content";

export async function TreatmentView({ treatment: t }: { treatment: Treatment }) {
  const [settings, all] = await Promise.all([getSettings(), getTreatments()]);
  const others = all.filter((o) => o.category.slug === t.category.slug && o.slug !== t.slug).slice(0, 3);
  const phone = settings.phones[0];

  return (
    <main id="main">
      <div className="wrap grid gap-x-20 gap-y-10 pt-6 pb-section lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:pt-9">
        <div>
          <Breadcrumbs
            trail={[
              { label: t.category.name, href: pathTo(t.category.slug) },
              { label: t.name, href: pathTo(t.slug) },
            ]}
            className="text-bronze"
          />
          <h1 className="mt-6 max-w-[14ch] text-hero lg:mt-14">{t.name}</h1>
          <p className="mt-6 max-w-[44ch] text-lead text-ink-soft lg:mt-8">{t.summary}</p>

          <dl className="mt-9 max-w-md border-t border-stone">
            {t.options.map((option) => (
              <div key={optionKey(option)} className="flex items-baseline justify-between gap-6 border-b border-stone py-4">
                <dt className="text-ink-soft">{option.minutes ? `${option.minutes} minutes` : "Price"}</dt>
                <dd className="font-display text-item tabular-nums">{formatPrice(option.price)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[0.9375rem] text-ink-soft">{settings.vatNote}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-4">
            <ButtonLink href={whatsappUrl(settings.whatsapp, treatmentMessage(t.name))}>
              <WhatsappIcon className="size-5" />
              Book on WhatsApp
            </ButtonLink>
            <ButtonLink href={`tel:${phone.tel}`} variant="quiet">Call {phone.display}</ButtonLink>
          </div>
        </div>
        {t.image && (
          <Photo
            image={t.image}
            preload
            sizes="(min-width: 1024px) 36vw, 90vw"
            className="aspect-[4/5] w-full object-cover lg:mt-16"
          />
        )}
      </div>

      {t.body.length > 0 && (
        <section className="bg-sand">
          <div className={cn("wrap grid gap-x-20 gap-y-12 py-section", t.gallery.length > 0 && "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]")}>
            <RichText value={t.body} />
            {t.gallery.length > 0 && (
              <ul className={cn("grid content-start gap-3 sm:gap-5", t.gallery.length > 1 && "grid-cols-2", t.gallery.length < 4 && "lg:grid-cols-1")}>
                {t.gallery.map((image) => (
                  <li key={image.src}>
                    <Photo image={image} sizes="(min-width: 1024px) 36vw, 90vw" className="aspect-[5/6] w-full object-cover" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="wrap grid gap-x-16 gap-y-8 py-section lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <h2 className="text-title">You may also like</h2>
            <ButtonLink href={pathTo(t.category.slug)} variant="quiet" className="mt-4 text-bronze decoration-bronze">
              See all: {t.category.name}
            </ButtonLink>
          </div>
          <TreatmentRows treatments={others} whatsapp={settings.whatsapp} />
        </section>
      )}

      <JsonLd data={treatmentData(t)} />
      <BookingSection initial={t.name} />
    </main>
  );
}
