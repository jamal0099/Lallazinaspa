import type { ImageRef } from "@/types/content";

type Crop = { top: number; bottom: number; left: number; right: number };
type RawPhoto = {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  crop: Crop | null;
  hotspot: { x: number; y: number } | null;
};

const isPhoto = (value: object): value is RawPhoto => "src" in value && "crop" in value && "hotspot" in value;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Applies the crop and point of interest that the editor set in the Studio. */
function toImageRef({ src, crop, hotspot, ...photo }: RawPhoto): ImageRef | null {
  if (!src) return null;
  const { top = 0, bottom = 0, left = 0, right = 0 } = crop ?? {};
  const isCropped = top + bottom + left + right > 0;
  const width = Math.round(photo.width * (1 - left - right));
  const height = Math.round(photo.height * (1 - top - bottom));
  const rect = [Math.round(photo.width * left), Math.round(photo.height * top), width, height].join(",");
  return {
    ...photo,
    src: isCropped ? `${src}?rect=${rect}` : src,
    width,
    height,
    ...(hotspot && {
      focus: {
        x: clamp((hotspot.x - left) / (1 - left - right)),
        y: clamp((hotspot.y - top) / (1 - top - bottom)),
      },
    }),
  };
}

/** Turns every photo in a query result into an `ImageRef`, at any depth. */
export function resolveImages(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(resolveImages).filter((item) => item !== null);
  if (value === null || typeof value !== "object") return value;
  if (isPhoto(value)) return toImageRef(value);
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolveImages(item)]));
}
