import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { pathTo } from "@/config/routes";
import type { Treatment } from "@/types/content";
import { TreatmentPrice } from "./treatment-price";
import { BookLink } from "./treatment-rows";

/** Photo beside the text on phones, above it on wider screens. */
export function TreatmentCard({ treatment: t, whatsapp }: { treatment: Treatment; whatsapp: string }) {
  return (
    <article className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-5 sm:block">
      {t.image && (
        <Link href={pathTo(t.slug)} tabIndex={-1} aria-hidden="true" className="block overflow-hidden">
          <Photo
            image={t.image}
            alt=""
            sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 104px"
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-settle hover:scale-[1.03]"
          />
        </Link>
      )}
      <div className="col-start-2">
        <div className="flex flex-col gap-x-5 sm:mt-6 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-item">
            <Link href={pathTo(t.slug)} className="transition-colors hover:text-bronze">{t.name}</Link>
          </h3>
          <TreatmentPrice options={t.options} className="items-start pt-0 sm:items-end sm:pt-1" />
        </div>
        <p className="mt-2 text-ink-soft">{t.summary}</p>
        <p className="mt-3 flex flex-wrap gap-x-6 text-bronze">
          <BookLink name={t.name} whatsapp={whatsapp} className="my-0 hover:text-ink" />
          <Link href={pathTo(t.slug)} className="inline-flex min-h-11 items-center underline decoration-transparent underline-offset-4 hover:decoration-current">
            <span>Details<span className="sr-only"> of {t.name}</span></span>
          </Link>
        </p>
      </div>
    </article>
  );
}
