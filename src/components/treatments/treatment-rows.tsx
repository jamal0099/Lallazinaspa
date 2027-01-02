import Link from "next/link";
import { treatmentMessage, whatsappUrl } from "@/lib/booking";
import { pathTo } from "@/config/routes";
import { cn } from "@/lib/utils";
import type { Treatment } from "@/types/content";
import { TreatmentPrice } from "./treatment-price";

const tones = {
  light: { line: "border-stone", name: "hover:text-bronze", text: "text-ink-soft", book: "text-bronze hover:text-ink" },
  dark: { line: "border-champagne/30", name: "hover:text-gold", text: "text-sand", book: "text-champagne hover:text-gold" },
};

/** Price list: the name opens the treatment's page, "Book" opens WhatsApp. */
export function TreatmentRows({
  treatments,
  whatsapp,
  tone = "light",
  className,
}: {
  treatments: Treatment[];
  whatsapp: string;
  tone?: keyof typeof tones;
  className?: string;
}) {
  const style = tones[tone];
  return (
    <ul className={cn("border-t", style.line, className)}>
      {treatments.map((t) => (
        <li key={t.slug} className={cn("grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b py-5", style.line)}>
          <Link href={pathTo(t.slug)} className={cn("font-display text-item transition-colors", style.name)}>
            {t.name}
          </Link>
          <TreatmentPrice options={t.options} />
          <p className={cn("col-span-2 max-w-[46ch] sm:col-span-1", style.text)}>{t.summary}</p>
          <BookLink name={t.name} whatsapp={whatsapp} className={cn("sm:self-end sm:justify-self-end", style.book)} />
        </li>
      ))}
    </ul>
  );
}

export function BookLink({ name, whatsapp, className }: { name: string; whatsapp: string; className?: string }) {
  return (
    <a
      href={whatsappUrl(whatsapp, treatmentMessage(name))}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("-my-2 inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 transition-colors", className)}
    >
      <span>Book<span className="sr-only"> {name} on WhatsApp</span></span>
    </a>
  );
}
