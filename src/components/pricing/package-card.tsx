import { ButtonLink } from "@/components/ui/button";
import { packageMessage, whatsappUrl } from "@/lib/booking";
import { cn } from "@/lib/utils";
import type { SpaPackage } from "@/types/content";
import { PriceNow } from "./price-now";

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

/** One bay of the arcade. For use on black, inside a list. */
export function PackageCard({
  spaPackage: p,
  whatsapp,
  headingLevel: Heading = "h3",
  className,
}: {
  spaPackage: SpaPackage;
  whatsapp: string;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  return (
    <li className={cn("flex flex-col", className)}>
      <BayArch />
      <div className="flex grow flex-col border-x border-b border-champagne px-6 pb-7 text-center">
        <Heading className="-mt-14 text-[2.125rem] leading-none">{p.name}</Heading>
        <PriceNow price={p.price} priceBefore={p.priceBefore} className="mt-4 text-gold" />
        {p.note && <p className="mt-1 text-champagne">{p.note}</p>}
        <ul className="mt-7 mb-9 space-y-2 text-sand">
          {p.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <ButtonLink variant="outline" href={whatsappUrl(whatsapp, packageMessage(p.name))} className="mt-auto min-h-12 border-champagne">
          <span>Book<span className="sr-only"> the {p.name} package on WhatsApp</span></span>
        </ButtonLink>
      </div>
    </li>
  );
}
