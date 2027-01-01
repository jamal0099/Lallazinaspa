import { Shell } from "@/components/brand/shell";
import type { Homepage, SiteSettings } from "@/types/content";
import { BookingComposer, type BookingGroup } from "./booking-composer";

export function Booking({
  content,
  groups,
  settings,
  initial,
}: {
  content: Homepage["booking"];
  groups: BookingGroup[];
  settings: SiteSettings;
  initial?: string;
}) {
  const phone = settings.phones[0];
  return (
    <section id="book" className="on-black relative overflow-clip bg-black text-ivory">
      <Shell className="top-full left-0 w-[380vmax] lg:w-[230vmax] -translate-x-1/2 -translate-y-1/2" />
      <div className="wrap relative grid gap-12 py-section lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <h2 className="max-w-[12ch] text-title">{content.heading}</h2>
          <p className="mt-6 max-w-[36ch] text-lead text-sand">{content.text}</p>
          <p className="mt-6 text-lead text-sand">
            Prefer to talk?{" "}
            <a href={`tel:${phone.tel}`} className="whitespace-nowrap text-ivory underline decoration-gold decoration-1 underline-offset-8">
              Call {phone.display}
            </a>
          </p>
        </div>
        <BookingComposer groups={groups} whatsapp={settings.whatsapp} initial={initial} />
      </div>
    </section>
  );
}
