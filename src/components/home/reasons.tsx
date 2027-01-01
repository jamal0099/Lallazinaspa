import Image from "next/image";
import type { Homepage } from "@/types/content";

export function Reasons({ reasons }: { reasons: Homepage["reasons"] }) {
  return (
    <section className="wrap grid items-center gap-12 py-section md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-24">
      <div>
        <h2 className="text-title">{reasons.heading}</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 md:grid-cols-1 lg:mt-14 lg:grid-cols-2">
          {reasons.items.map((item) => (
            <div key={item.title}>
              <dt className="font-display text-item">{item.title}</dt>
              <dd className="mt-2 max-w-[36ch] text-ink-soft">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Image
        src={reasons.image.src}
        alt={reasons.image.alt}
        width={reasons.image.width}
        height={reasons.image.height}
        sizes="(min-width: 1024px) 36vw, 90vw"
        className="aspect-[4/5] w-full object-cover"
      />
    </section>
  );
}
