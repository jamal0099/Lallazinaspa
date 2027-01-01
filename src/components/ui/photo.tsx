import Image, { type ImageProps } from "next/image";
import type { ImageRef } from "@/types/content";

/**
 * A photograph from the CMS. Pass `fill` to cover the parent, otherwise the
 * photo's own size is used. The point of interest set in the Studio stays in view.
 */
export function Photo({
  image,
  alt,
  style,
  fill,
  ...props
}: { image: ImageRef; alt?: string } & Omit<ImageProps, "src" | "alt" | "width" | "height">) {
  const size = fill ? { fill } : { width: image.width, height: image.height };
  const objectPosition = image.focus ? `${image.focus.x * 100}% ${image.focus.y * 100}%` : undefined;
  return <Image src={image.src} alt={alt ?? image.alt} style={{ objectPosition, ...style }} {...size} {...props} />;
}
