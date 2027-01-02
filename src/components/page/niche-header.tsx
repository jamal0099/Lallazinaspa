import type { ReactNode } from "react";
import { Shell } from "@/components/brand/shell";
import { Photo } from "@/components/ui/photo";
import type { Crumb } from "@/lib/structured-data";
import type { ImageRef } from "@/types/content";
import { Breadcrumbs } from "./breadcrumbs";

/** The homepage niche at a smaller scale, for pages that lead with a photo. */
export function NicheHeader({
  trail,
  heading,
  intro,
  image,
  children,
}: {
  trail: Crumb[];
  heading: string;
  intro?: string | null;
  image: ImageRef | null;
  children?: ReactNode;
}) {
  return (
    <header className="on-black overflow-clip bg-black text-ivory">
      <div className="wrap grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="relative z-10 pt-6 pb-12 lg:pt-9 lg:pb-24">
          <Breadcrumbs trail={trail} className="text-champagne" />
          <h1 className="mt-6 max-w-[14ch] text-hero lg:mt-16">{heading}</h1>
          {intro && <p className="mt-6 max-w-[46ch] text-lead text-sand lg:mt-8">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-4 lg:mt-10">{children}</div>}
        </div>
        {image && (
          <div className="relative mx-auto h-80 w-[min(70vw,17rem)] self-end lg:h-[34rem] lg:w-full lg:max-w-[26rem]">
            <Shell className="top-[60%] left-1/2 w-[260vmax] -translate-x-1/2 -translate-y-1/2" />
            <div className="arch relative h-full overflow-hidden">
              <Photo image={image} fill preload sizes="(min-width: 1024px) 26rem, 70vw" className="object-cover" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
