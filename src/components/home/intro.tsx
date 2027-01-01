import Image from "next/image";
import type { Homepage } from "@/types/content";

export function Intro({ intro }: { intro: Homepage["intro"] }) {
  return (
    <section className="wrap grid items-center gap-10 py-section md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-24">
      <Image
        src={intro.image.src}
        alt={intro.image.alt}
        width={intro.image.width}
        height={intro.image.height}
        sizes="(min-width: 1024px) 40vw, 90vw"
        className="order-2 aspect-[4/5] w-full object-cover md:order-1"
      />
      <div className="order-1 md:order-2">
        <h2 className="max-w-[14ch] text-title">{intro.heading}</h2>
        <div className="mt-7 max-w-[52ch] space-y-5 text-lead text-ink-soft lg:mt-10">
          {intro.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
