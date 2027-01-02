import { Photo } from "@/components/ui/photo";
import type { Scrub } from "@/types/content";

export function ScrubList({ scrubs, headingLevel: Heading = "h3" }: { scrubs: Scrub[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-x-12 gap-y-12 md:grid-cols-2">
      {scrubs.map((s) => (
        <li key={s.slug} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-6 sm:grid-cols-[10rem_minmax(0,1fr)]">
          {s.image && <Photo image={s.image} alt="" sizes="160px" className="aspect-square w-full object-cover" />}
          <div className="col-start-2">
            <Heading className="text-item">{s.name}</Heading>
            {s.origin && <p className="mt-1 text-bronze">{s.origin}</p>}
            <p className="mt-2 text-ink-soft">{s.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
