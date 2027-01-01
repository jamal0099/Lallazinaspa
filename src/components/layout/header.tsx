import { LogoHorizontal } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { GENERAL_ENQUIRY, whatsappUrl } from "@/lib/booking";
import type { SiteSettings } from "@/types/content";
import { MobileMenu } from "./mobile-menu";

export function Header({ settings }: { settings: SiteSettings }) {
  return (
    <header className="on-black sticky top-0 z-40 bg-black text-ivory">
      <div className="wrap flex h-18 items-center justify-between gap-6 lg:h-20">
        <a href="#top" aria-label={`${settings.legalName}, back to top`} className="text-champagne">
          <LogoHorizontal className="h-11 lg:h-13" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7 xl:gap-9">
            {settings.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center underline decoration-transparent decoration-1 underline-offset-8 transition-colors hover:decoration-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink
          href={whatsappUrl(settings.whatsapp, GENERAL_ENQUIRY)}
          external
          className="hidden min-h-11 px-5 text-base lg:inline-flex"
        >
          Book a visit
        </ButtonLink>

        <MobileMenu settings={settings} />
      </div>
    </header>
  );
}
