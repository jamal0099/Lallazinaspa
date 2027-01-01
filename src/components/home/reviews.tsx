import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Homepage, Review, SiteSettings } from "@/types/content";

function Quote({ review, large }: { review: Review; large?: boolean }) {
  const arabic = review.language === "ar";
  return (
    <figure className={cn("h-full", large ? "" : "border-t border-ink/25 pt-6")}>
      <blockquote
        lang={review.language}
        dir={arabic ? "rtl" : "ltr"}
        className={cn(
          arabic ? "font-arabic text-[1.625rem] leading-[1.7]" : "font-display",
          large ? "max-w-[22ch] text-title" : !arabic && "text-item",
        )}
      >
        <p>{arabic ? review.text : `“${review.text}”`}</p>
      </blockquote>
      <figcaption className={cn("text-ink-soft", large ? "mt-7" : "mt-4")}>
        {review.author}, {review.source} review
      </figcaption>
    </figure>
  );
}

export function Reviews({
  content,
  reviews,
  settings,
}: {
  content: Homepage["reviews"];
  reviews: Review[];
  settings: SiteSettings;
}) {
  const [lead, ...rest] = [...reviews].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  if (!lead) return null;
  return (
    <section className="bg-sand">
      <div className="wrap py-section">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="text-[2.125rem] leading-tight">{content.heading}</h2>
          <ButtonLink variant="quiet" external href={settings.mapsUrl} className="text-bronze decoration-bronze">
            {content.linkLabel}
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <Quote review={lead} large />
          <div className="grid gap-8">
            {rest.map((r) => (
              <Quote key={r.author} review={r} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
