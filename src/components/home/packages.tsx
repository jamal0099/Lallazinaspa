import { ButtonLink } from "@/components/ui/button";
import { ScrollButtons } from "@/components/ui/scroll-buttons";
import { treatmentMessage, whatsappUrl } from "@/lib/booking";
import { formatPrice } from "@/lib/format";
import type { Course, Homepage, SiteSettings, SpaPackage } from "@/types/content";

/** Top of one bay of the arcade. The sides are borders, so a bay grows freely. */
function BayArch() {
  return (
    <svg viewBox="0 0 100 62" preserveAspectRatio="none" aria-hidden="true" className="block h-36 w-full overflow-visible text-champagne">
      <path
        d="M0 62C0 36 22 15 50 1C78 15 100 36 100 62"
        fill="none"
        stroke="currentColor"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Packages({
  content,
  packages,
  courses,
  settings,
}: {
  content: Homepage["packages"];
  packages: SpaPackage[];
  courses: Course[];
  settings: SiteSettings;
}) {
  return (
    <section id="packages" className="on-black overflow-clip bg-black py-section text-ivory">
      <div className="wrap flex items-end justify-between gap-6">
        <div>
          <h2 className="text-title">{content.heading}</h2>
          <p className="mt-5 max-w-[44ch] text-lead text-sand">{content.text}</p>
        </div>
        <ScrollButtons target="package-list" label="package" className="hidden text-champagne sm:flex xl:hidden" />
      </div>

      <ul
        id="package-list"
        tabIndex={0}
        aria-label={content.heading}
        className="scroller mt-12 flex gap-5 xl:gap-7"
      >
        {packages.map((p) => (
          <li key={p.slug} className="flex w-[78vw] max-w-80 shrink-0 snap-start flex-col xl:w-auto xl:max-w-none xl:flex-1">
            <BayArch />
            <div className="flex grow flex-col border-x border-b border-champagne px-6 pb-7 text-center">
              <h3 className="-mt-14 text-[2.125rem] leading-none">{p.name}</h3>
              <p className="mt-4 text-item text-gold tabular-nums">
                {p.priceBefore && (
                  <s className="mr-3 text-lg text-champagne">
                    <span className="sr-only">Usually </span>
                    {formatPrice(p.priceBefore)}
                  </s>
                )}
                {formatPrice(p.price)}
              </p>
              {p.note && <p className="mt-1 text-champagne">{p.note}</p>}
              <ul className="mt-7 mb-9 space-y-2 text-sand">
                {p.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ButtonLink
                variant="outline"
                external
                href={whatsappUrl(settings.whatsapp, treatmentMessage(`${p.name} package`))}
                className="mt-auto min-h-12 border-champagne"
              >
                Book<span className="sr-only"> the {p.name} package on WhatsApp</span>
              </ButtonLink>
            </div>
          </li>
        ))}
      </ul>

      <div className="wrap mt-20 grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div>
          <h3 className="text-[2.125rem] leading-tight">{content.coursesHeading}</h3>
          <p className="mt-3 max-w-[36ch] text-sand">{content.coursesText}</p>
        </div>
        <ul className="border-t border-champagne/30">
          {courses.map((c) => (
            <li key={c.slug} className="border-b border-champagne/30">
              <a
                href={whatsappUrl(settings.whatsapp, treatmentMessage(`${c.name}, ${c.sessions} sessions of ${c.minutes} minutes`))}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 py-4 sm:grid-cols-[1.1fr_1fr_6rem_auto]"
              >
                <span className="text-lg transition-colors group-hover:text-gold">{c.name}</span>
                <span className="order-3 text-champagne sm:order-none">{c.sessions} sessions of {c.minutes} min</span>
                <span className="text-right font-medium tabular-nums">{formatPrice(c.price)}</span>
                <span className="order-4 text-right text-champagne underline decoration-1 underline-offset-4 group-hover:text-gold sm:order-none">
                  Book<span className="sr-only"> {c.name} sessions on WhatsApp</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="text-[0.9375rem] text-champagne lg:col-start-2">{settings.vatNote}</p>
      </div>
    </section>
  );
}
