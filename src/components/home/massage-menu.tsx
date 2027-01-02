"use client";

import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { BookLink } from "@/components/treatments/treatment-rows";
import { TreatmentPrice } from "@/components/treatments/treatment-price";
import { Photo } from "@/components/ui/photo";
import { pathTo } from "@/config/routes";
import type { Treatment } from "@/types/content";

/**
 * A price list that shows each massage as you move through it. On phones every
 * row carries its own photo instead.
 */
export function MassageMenu({ treatments, whatsapp }: { treatments: Treatment[]; whatsapp: string }) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const image = treatments[active]?.image;

  return (
    <div className="mt-10 grid gap-20 lg:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <ul className="border-t border-stone">
        {treatments.map((t, i) => (
          <li key={t.slug} className="border-b border-stone" onMouseEnter={() => setActive(i)}>
            <div onFocus={() => setActive(i)} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-5 py-5 lg:grid-cols-1">
              {t.image && (
                <Photo image={t.image} alt="" sizes="88px" className="aspect-[5/6] w-full object-cover lg:hidden" />
              )}
              <div className="grid content-start gap-x-5 gap-y-1 sm:grid-cols-[1fr_auto]">
                <Link href={pathTo(t.slug)} className="font-display text-item transition-colors hover:text-bronze">{t.name}</Link>
                <TreatmentPrice options={t.options} className="items-start pt-0 sm:items-end sm:pt-1" />
                <p className="max-w-[50ch] text-ink-soft">{t.summary}</p>
                <BookLink name={t.name} whatsapp={whatsapp} className="text-bronze hover:text-ink sm:self-end sm:justify-self-end" />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-sand">
          <LazyMotion features={domAnimation} strict>
            <AnimatePresence initial={false}>
              {image && (
                <m.div
                  key={image.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.45 }}
                >
                  <Photo image={image} fill sizes="36vw" className="object-cover" />
                </m.div>
              )}
            </AnimatePresence>
          </LazyMotion>
        </div>
      </div>
    </div>
  );
}
