import { ButtonLink } from "@/components/ui/button";
import { formatDays, formatHours } from "@/lib/format";
import type { Homepage, SiteSettings } from "@/types/content";

export function FindUs({ content, settings }: { content: Homepage["location"]; settings: SiteSettings }) {
  return (
    <section id="find-us" className="border-t border-stone">
      <div className="wrap grid gap-12 py-section md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-24">
        <div>
          <h2 className="text-title">{content.heading}</h2>
          <p className="mt-5 text-lead text-ink-soft">{content.text}</p>
          <address className="mt-9 font-display text-[clamp(1.75rem,1.4rem+1.3vw,2.5rem)] leading-[1.2] not-italic">
            {settings.address.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <ButtonLink variant="outline" href={settings.mapsUrl} className="mt-9">
            Open in Google Maps
          </ButtonLink>
        </div>
        <dl className="divide-y divide-stone self-start border-y border-stone">
          <div className="py-6">
            <dt className="text-ink-soft">Opening hours</dt>
            {settings.hours.map((h) => (
              <dd key={h.days.join()} className="mt-1 font-display text-item">
                {formatDays(h.days)}
                <br />
                {formatHours(h)}
              </dd>
            ))}
          </div>
          {settings.phones.map((p) => (
            <div key={p.tel} className="py-4">
              <dt className="text-ink-soft">{p.label}</dt>
              <dd>
                <a href={`tel:${p.tel}`} className="inline-flex min-h-11 items-center font-display text-item hover:text-bronze">
                  {p.display}
                </a>
              </dd>
            </div>
          ))}
          <div className="py-6">
            <dt className="text-ink-soft">We accept</dt>
            <dd className="mt-1 font-display text-item">{settings.payment}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
