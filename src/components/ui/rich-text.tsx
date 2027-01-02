import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { cn } from "@/lib/utils";
import type { ImageRef, RichText as RichTextValue } from "@/types/content";
import { SmartLink } from "./button";
import { Photo } from "./photo";

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="mt-12 text-[2.125rem] leading-tight first:mt-0">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-9 text-item first:mt-0">{children}</h3>,
    normal: ({ children }) => <p className="mt-5 first:mt-0">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-bronze">{children}</ul>,
    number: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-5 marker:text-bronze">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    link: ({ value, children }) => (
      <SmartLink href={value?.href ?? "/"} className="text-bronze underline decoration-1 underline-offset-4 hover:text-ink">
        {children}
      </SmartLink>
    ),
  },
  types: {
    photo: ({ value }: { value: ImageRef }) => (
      <Photo image={value} sizes="(min-width: 768px) 42rem, 90vw" className="mt-9 h-auto w-full" />
    ),
  },
};

/** Text written in the CMS, in the site's own type. */
export function RichText({ value, className }: { value: RichTextValue; className?: string }) {
  return (
    <div className={cn("max-w-[42rem] text-lead text-ink-soft [&_h2]:text-ink [&_h3]:text-ink", className)}>
      <PortableText value={value} components={components} onMissingComponent={false} />
    </div>
  );
}
