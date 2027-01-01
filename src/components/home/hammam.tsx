import Image from "next/image";
import { TileFrieze } from "@/components/brand/tile-frieze";
import { TreatmentPrice } from "@/components/treatments/treatment-price";
import { treatmentMessage, whatsappUrl } from "@/lib/booking";
import type { Homepage, SiteSettings, Treatment } from "@/types/content";

export function Hammam({
  content,
  treatments,
  settings,
}: {
  content: Homepage["hammam"];
  treatments: Treatment[];
  settings: SiteSettings;
}) {
  return (
    <section id="moroccan-bath" className="on-black bg-black text-ivory">
      <TileFrieze className="text-champagne/45" />
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative h-[115vw] max-h-[42rem] lg:h-auto lg:max-h-none">
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[50%_40%]"
          />
        </div>

        <div className="px-gutter py-16 lg:py-section lg:pr-edge lg:pl-20">
          <h2 className="text-title">{content.heading}</h2>
          <p className="mt-6 max-w-[50ch] text-lead text-sand">{content.text}</p>

          <h3 className="mt-14 text-item text-champagne">{content.stepsHeading}</h3>
          <ol className="mt-5 grid gap-x-12 gap-y-7 sm:grid-cols-2">
            {content.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[1.75rem_1fr]">
                <span aria-hidden="true" className="font-display text-item text-gold">{i + 1}</span>
                <div>
                  <h4 className="font-display text-item">{step.title}</h4>
                  <p className="mt-1 text-sand">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul className="mt-16 border-t border-champagne/30">
            {treatments.map((t) => (
              <li key={t.slug} className="border-b border-champagne/30">
                <a
                  href={whatsappUrl(settings.whatsapp, treatmentMessage(t.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5"
                >
                  <span className="font-display text-item transition-colors group-hover:text-gold">{t.name}</span>
                  <TreatmentPrice options={t.options} />
                  <span className="col-span-2 max-w-[46ch] text-sand sm:col-span-1">{t.summary}</span>
                  <span className="text-champagne sm:self-end sm:text-right underline decoration-1 underline-offset-4 group-hover:text-gold">
                    Book<span className="sr-only"> {t.name} on WhatsApp</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.9375rem] text-champagne">{settings.vatNote}</p>
        </div>
      </div>
    </section>
  );
}
