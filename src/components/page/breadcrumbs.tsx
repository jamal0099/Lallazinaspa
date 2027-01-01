import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbData, type Crumb } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

/** Pass the trail without the homepage. The last entry is the page itself. */
export function Breadcrumbs({ trail, className }: { trail: Crumb[]; className?: string }) {
  const crumbs = [{ label: "Home", href: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className={cn("text-[0.9375rem]", className)}>
      <ol className="flex flex-wrap gap-x-2.5">
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <li key={crumb.href} className="flex items-center gap-2.5">
              {isLast ? (
                <span aria-current="page">{crumb.label}</span>
              ) : (
                <>
                  <Link href={crumb.href} className="inline-flex min-h-11 items-center underline decoration-transparent underline-offset-4 hover:decoration-current">
                    {crumb.label}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={breadcrumbData(crumbs)} />
    </nav>
  );
}
