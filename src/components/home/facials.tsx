import Image from "next/image";
import { TreatmentPrice } from "@/components/treatments/treatment-price";
import { ButtonLink } from "@/components/ui/button";
import { treatmentMessage, whatsappUrl } from "@/lib/booking";
import type { Homepage, SiteSettings, Treatment } from "@/types/content";

export function Facials({
  content,
  treatments,
  settings,
}: {
  content: Homepage["facials"];
  treatments: Treatment[];
  settings: SiteSettings;
}) {
  return (
    <section id="facials" className="bg-sand">
      <div className="wrap grid gap-x-8 gap-y-12 py-section sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className="text-title">{content.heading}</h2>
          <p className="mt-5 max-w-[30ch] text-lead text-ink-soft">{content.text}</p>
        </div>
        {treatments.map((t) => (
          <article key={t.slug}>
            {t.image && (
              <Image
                src={t.image.src}
                alt={t.image.alt}
                width={t.image.width}
                height={t.image.height}
                sizes="(min-width: 1024px) 28vw, 90vw"
                className="aspect-[4/5] w-full object-cover"
              />
            )}
            <div className="mt-6 flex items-baseline justify-between gap-5">
              <h3 className="text-item">{t.name}</h3>
              <TreatmentPrice options={t.options} />
            </div>
            <p className="mt-2 text-ink-soft">{t.summary}</p>
            <ButtonLink
              variant="quiet"
              external
              href={whatsappUrl(settings.whatsapp, treatmentMessage(t.name))}
              className="mt-2 text-bronze decoration-bronze"
            >
              <span>Book on WhatsApp<span className="sr-only">: {t.name}</span></span>
            </ButtonLink>
          </article>
        ))}
      </div>
    </section>
  );
}
