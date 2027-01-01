"use client";

import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { TreatmentPrice } from "@/components/treatments/treatment-price";
import { treatmentMessage, whatsappUrl } from "@/lib/booking";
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
            <a
              href={whatsappUrl(whatsapp, treatmentMessage(t.name))}
              target="_blank"
              rel="noopener noreferrer"
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-5 py-5 lg:grid-cols-1"
            >
              {t.image && (
                <Image
                  src={t.image.src}
                  alt=""
                  width={176}
                  height={208}
                  className="aspect-[5/6] w-full object-cover lg:hidden"
                />
              )}
              <span className="grid content-start gap-x-5 gap-y-1 sm:grid-cols-[1fr_auto]">
                <span className="font-display text-item transition-colors group-hover:text-bronze">{t.name}</span>
                <TreatmentPrice options={t.options} className="items-start pt-0 sm:items-end sm:pt-1" />
                <span className="max-w-[50ch] text-ink-soft">{t.summary}</span>
                <span className="text-bronze underline decoration-1 underline-offset-4 sm:self-end sm:text-right">
                  Book<span className="sr-only"> {t.name} on WhatsApp</span>
                </span>
              </span>
            </a>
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
                  <Image src={image.src} alt={image.alt} fill sizes="36vw" className="object-cover" />
                </m.div>
              )}
            </AnimatePresence>
          </LazyMotion>
        </div>
      </div>
    </div>
  );
}
