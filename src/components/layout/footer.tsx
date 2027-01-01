import { Emblem, Wordmark } from "@/components/brand/logo";
import { FacebookIcon, InstagramIcon } from "@/components/brand/social-icons";
import { TileFrieze } from "@/components/brand/tile-frieze";
import type { SiteSettings } from "@/types/content";

export function Footer({ settings }: { settings: SiteSettings }) {
  const link = "inline-flex min-h-11 items-center hover:text-gold";
  return (
    <footer className="on-black bg-black pb-24 text-ivory lg:pb-12">
      <TileFrieze className="text-champagne/45" />
      <div className="wrap grid gap-12 pt-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="text-champagne">
          <Emblem className="h-20 w-auto" />
          <Wordmark className="mt-4 h-12 w-auto" />
          <p className="sr-only">{settings.legalName}</p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {settings.navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={link}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ul>
          {settings.phones.map((p) => (
            <li key={p.tel}>
              <a href={`tel:${p.tel}`} className={link}>{p.display}</a>
            </li>
          ))}
          <li>
            <a href={`mailto:${settings.email}`} className={link}>{settings.email}</a>
          </li>
          <li className="mt-3 -ml-3 flex">
            <a href={settings.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Lalla Zina on Instagram" className="grid size-12 place-items-center hover:text-gold">
              <InstagramIcon className="size-5" />
            </a>
            <a href={settings.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Lalla Zina on Facebook" className="grid size-12 place-items-center hover:text-gold">
              <FacebookIcon className="size-5" />
            </a>
          </li>
        </ul>
      </div>
      <p className="wrap mt-14 text-[0.9375rem] text-champagne">© {settings.legalName}, Abu Dhabi</p>
    </footer>
  );
}
