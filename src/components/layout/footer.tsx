import { Emblem, Wordmark } from "@/components/brand/logo";
import { FacebookIcon, InstagramIcon } from "@/components/brand/social-icons";
import { TileFrieze } from "@/components/brand/tile-frieze";
import { SmartLink } from "@/components/ui/button";
import type { SiteSettings } from "@/types/content";

export function Footer({ settings }: { settings: SiteSettings }) {
  const link = "inline-flex min-h-11 items-center hover:text-gold";
  return (
    <footer className="on-black bg-black pb-24 text-ivory lg:pb-12">
      <TileFrieze className="text-champagne/45" />
      <div className="wrap grid gap-12 pt-16 grid-cols-2 gap-x-6 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div className="col-span-2 text-champagne lg:col-span-1">
          <Emblem className="h-20 w-auto" />
          <Wordmark className="mt-4 h-12 w-auto" />
          <p className="sr-only">{settings.legalName}</p>
        </div>
        {[settings.navigation, settings.footerNavigation].map((items, i) => (
          <nav key={i} aria-label={i ? "More pages" : "Footer"}>
            <ul>
              {items.map((item) => (
                <li key={item.href}>
                  <SmartLink href={item.href} className={link}>{item.label}</SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <ul className="col-span-2 lg:col-span-1">
          {settings.phones.map((p) => (
            <li key={p.tel}>
              <a href={`tel:${p.tel}`} className={link}>{p.display}</a>
            </li>
          ))}
          <li>
            <a href={`mailto:${settings.email}`} className={link}>{settings.email}</a>
          </li>
          <li className="mt-3 -ml-3 flex">
            {[
              { name: "Instagram", href: settings.social.instagram, Icon: InstagramIcon },
              { name: "Facebook", href: settings.social.facebook, Icon: FacebookIcon },
            ].map(({ name, href, Icon }) => href && (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${settings.name} on ${name}`} className="grid size-12 place-items-center hover:text-gold">
                <Icon className="size-5" />
              </a>
            ))}
          </li>
        </ul>
      </div>
      <p className="wrap mt-14 text-[0.9375rem] text-champagne">© {settings.legalName}, Abu Dhabi</p>
    </footer>
  );
}
