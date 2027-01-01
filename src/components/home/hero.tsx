import Image from "next/image";
import { Shell } from "@/components/brand/shell";
import { WhatsappIcon } from "@/components/brand/social-icons";
import { ButtonLink } from "@/components/ui/button";
import { GENERAL_ENQUIRY, whatsappUrl } from "@/lib/booking";
import type { Homepage, SiteSettings } from "@/types/content";

export function Hero({ hero, settings }: { hero: Homepage["hero"]; settings: SiteSettings }) {
  return (
    <section id="top" className="on-black overflow-clip bg-black text-ivory">
      <div className="wrap grid items-end lg:min-h-[min(calc(100svh-5rem),56rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div className="relative z-10 order-2 pt-9 pb-14 lg:order-1 lg:self-center lg:py-20">
          <h1 className="max-w-[13ch] text-hero">{hero.heading}</h1>
          <p className="mt-6 max-w-[40ch] text-lead text-sand lg:mt-8">{hero.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-4 lg:mt-11">
            <ButtonLink href={whatsappUrl(settings.whatsapp, GENERAL_ENQUIRY)} external>
              <WhatsappIcon className="size-5" />
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="quiet">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <div className="relative order-1 mx-auto h-[min(50svh,26rem)] w-[min(74vw,18.5rem)] pt-6 lg:order-2 lg:h-[min(calc(100svh-7.5rem),52rem)] lg:w-full lg:max-w-[33rem] lg:pt-0">
          <Shell animate className="top-[58%] left-1/2 w-[260vmax] -translate-x-1/2 -translate-y-1/2" />
          <div className="niche-in arch relative h-full overflow-hidden">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 33rem, 210px"
              className="object-cover object-[50%_42%] lg:object-[50%_35%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
