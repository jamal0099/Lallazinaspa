import { Photo } from "@/components/ui/photo";
import { ButtonLink } from "@/components/ui/button";
import { ScrollButtons } from "@/components/ui/scroll-buttons";
import type { Homepage } from "@/types/content";

/** One long wall of photographs at a shared height, each at its own width. */
export function Gallery({ gallery }: { gallery: Homepage["gallery"] }) {
  return (
    <section id="gallery" className="overflow-clip py-section">
      <div className="wrap flex items-end justify-between gap-6">
        <div>
          <h2 className="text-title">{gallery.heading}</h2>
          <p className="mt-5 max-w-[44ch] text-lead text-ink-soft">{gallery.text}</p>
        </div>
        <ScrollButtons target="gallery-wall" label="photo" className="hidden text-ink sm:flex" />
      </div>
      <ul
        id="gallery-wall"
        tabIndex={0}
        aria-label="Photographs of the spa"
        className="scroller mt-12 flex gap-3 sm:gap-5"
      >
        {gallery.images.map((image) => (
          <li key={image.src} className="h-[25rem] shrink-0 snap-start lg:h-[35rem]" style={{ aspectRatio: `${Math.min(1.5, image.width / image.height)}` }}>
            <Photo
              image={image}
              sizes="(min-width: 1024px) 50vw, 90vw"
              className="h-full w-full object-cover"
            />
          </li>
        ))}
      </ul>
      <div className="wrap mt-8">
        <ButtonLink href="/gallery/" variant="quiet" className="text-bronze decoration-bronze">See all photos</ButtonLink>
      </div>
    </section>
  );
}
