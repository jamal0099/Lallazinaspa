import { MoreLink } from "@/components/ui/more-link";
import type { Category, Homepage, SiteSettings, Treatment } from "@/types/content";
import { MassageMenu } from "./massage-menu";

export function Massage({
  content,
  category,
  treatments,
  settings,
}: {
  content: Homepage["massage"];
  category?: Category;
  treatments: Treatment[];
  settings: SiteSettings;
}) {
  return (
    <section id="massage" className="wrap py-section">
      <div className="lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-20">
        <h2 className="text-title">{content.heading}</h2>
        <p className="mt-5 max-w-[44ch] text-lead text-ink-soft">{content.text}</p>
      </div>
      <MassageMenu treatments={treatments} whatsapp={settings.whatsapp} />
      <p className="mt-5 text-[0.9375rem] text-ink-soft">{settings.vatNote}</p>
      <MoreLink category={category} className="mt-6 text-bronze decoration-bronze" />
    </section>
  );
}
