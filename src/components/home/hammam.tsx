import { TileFrieze } from "@/components/brand/tile-frieze";
import { MoreLink } from "@/components/ui/more-link";
import { TreatmentRows } from "@/components/treatments/treatment-rows";
import { Photo } from "@/components/ui/photo";
import type { Category, Homepage, SiteSettings, Treatment } from "@/types/content";

export function Hammam({
  content,
  category,
  treatments,
  settings,
}: {
  content: Homepage["hammam"];
  category?: Category;
  treatments: Treatment[];
  settings: SiteSettings;
}) {
  return (
    <section id="moroccan-bath" className="on-black bg-black text-ivory">
      <TileFrieze className="text-champagne/45" />
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative h-[115vw] max-h-[42rem] lg:h-auto lg:max-h-none">
          <Photo
            image={content.image}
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

          <TreatmentRows treatments={treatments} whatsapp={settings.whatsapp} tone="dark" className="mt-16" />
          <p className="mt-5 text-[0.9375rem] text-champagne">{settings.vatNote}</p>
          <MoreLink category={category} className="mt-8 text-ivory" />
        </div>
      </div>
    </section>
  );
}
