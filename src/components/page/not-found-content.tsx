import { ButtonLink } from "@/components/ui/button";
import type { SiteSettings } from "@/types/content";

export function NotFoundContent({ settings }: { settings: SiteSettings }) {
  return (
    <main id="main" className="wrap py-section">
      <h1 className="max-w-[16ch] text-hero">This page is not here any more</h1>
      <p className="mt-6 max-w-[44ch] text-lead text-ink-soft">
        It may have moved when we renewed our website. One of these will take you where you want to go.
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-9 gap-y-2">
        {[{ label: "Homepage", href: "/" }, ...settings.navigation].map((item) => (
          <li key={item.href}>
            <ButtonLink href={item.href} variant="quiet" className="text-bronze decoration-bronze">{item.label}</ButtonLink>
          </li>
        ))}
      </ul>
    </main>
  );
}
