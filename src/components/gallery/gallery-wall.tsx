"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useRef, useState } from "react";
import { Photo } from "@/components/ui/photo";
import type { ImageRef } from "@/types/content";

const SIZES_IN_WALL = "(min-width: 1024px) 30vw, 45vw";

/** Photos at their natural shape. Each one opens large, with arrow keys to move on. */
export function GalleryWall({ images }: { images: ImageRef[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const wall = useRef<HTMLUListElement>(null);
  const lastShown = useRef(0);
  const image = open === null ? null : images[open];
  const show = (i: number) => {
    lastShown.current = i;
    setOpen(i);
  };
  const move = (step: 1 | -1) => open !== null && show((open + step + images.length) % images.length);
  const control = "grid size-12 place-items-center border border-champagne/60 text-ivory transition-colors hover:border-gold hover:text-gold";

  return (
    <Dialog.Root open={open !== null} onOpenChange={(isOpen) => !isOpen && setOpen(null)}>
      <ul ref={wall} className="columns-2 gap-3 sm:gap-5 lg:columns-3">
        {images.map((photo, i) => (
          <li key={photo.src} className="mb-3 break-inside-avoid sm:mb-5">
            <button type="button" onClick={() => show(i)} className="block w-full cursor-zoom-in" aria-label={`Open photo: ${photo.alt}`}>
              <Photo
                image={photo}
                alt=""
                preload={i === 0}
                sizes={SIZES_IN_WALL}
                className="h-auto w-full"
              />
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            wall.current?.querySelectorAll("button")[lastShown.current]?.focus();
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") move(1);
            if (event.key === "ArrowLeft") move(-1);
          }}
          className="on-black fixed inset-0 z-50 flex flex-col bg-black p-4 text-ivory sm:p-6"
        >
          {image && open !== null && (
            <>
              <div key={image.src} className="relative min-h-0 grow">
                {/* The small version is there already, and fills the wait for the large one. */}
                <Photo image={image} alt="" fill sizes={SIZES_IN_WALL} className="object-contain" />
                <Photo image={image} alt="" fill sizes="100vw" className="object-contain" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-6">
                <Dialog.Title className="font-sans text-base text-sand" aria-live="polite">{image.alt}</Dialog.Title>
                <div className="flex shrink-0 gap-2">
                  <button type="button" className={control} onClick={() => move(-1)} aria-label="Previous photo">
                    <ArrowLeft className="size-5" strokeWidth={1.5} />
                  </button>
                  <button type="button" className={control} onClick={() => move(1)} aria-label="Next photo">
                    <ArrowRight className="size-5" strokeWidth={1.5} />
                  </button>
                  <Dialog.Close className={control} aria-label="Close photo">
                    <X className="size-5" strokeWidth={1.5} />
                  </Dialog.Close>
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
