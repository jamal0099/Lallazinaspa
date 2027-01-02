import Link from "next/link";
import { PageHeader } from "@/components/page/page-header";
import { Photo } from "@/components/ui/photo";
import { pathTo } from "@/config/routes";
import { getArticles, getPage } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { fixedPageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => fixedPageMetadata("blog");

export default async function JournalPage() {
  const [page, articles] = await Promise.all([getPage("blog"), getArticles()]);
  return (
    <main id="main">
      <PageHeader trail={[{ label: "Journal", href: "/blog/" }]} heading={page.heading} intro={page.intro} />
      <ul className="wrap grid gap-x-12 gap-y-14 pb-section md:grid-cols-2">
        {articles.map((a, i) => (
          <li key={a.slug}>
            <Link href={pathTo(a.slug)} className="group block">
              {a.image && (
                <Photo
                  image={a.image}
                  alt=""
                  preload={i === 0}
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="aspect-[3/2] w-full object-cover"
                />
              )}
              <h2 className="mt-6 text-[2.125rem] leading-[1.1] transition-colors group-hover:text-bronze">{a.title}</h2>
            </Link>
            <p className="mt-3 max-w-[50ch] text-ink-soft">{a.excerpt}</p>
            <p className="mt-3 text-[0.9375rem] text-bronze">
              <time dateTime={a.publishedOn}>{formatDate(a.publishedOn)}</time>
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
