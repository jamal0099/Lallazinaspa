import { pathTo } from "@/config/routes";
import { lowerFirst } from "@/lib/format";
import type { Category } from "@/types/content";
import { ButtonLink } from "./button";

export function MoreLink({ category, className }: { category?: Category; className?: string }) {
  if (!category) return null;
  return (
    <ButtonLink href={pathTo(category.slug)} variant="quiet" className={className}>
      More about {lowerFirst(category.heading)}
    </ButtonLink>
  );
}
