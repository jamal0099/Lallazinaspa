import Link from "next/link";
import { BookingSection } from "@/components/page/booking-section";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { Photo } from "@/components/ui/photo";
import { RichText } from "@/components/ui/rich-text";
import { pathTo } from "@/config/routes";
import { getArticles } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { articleData } from "@/lib/structured-data";
import type { Article } from "@/types/content";

export async function ArticleView({ article }: { article: Article }) {
  const more = (await getArticles()).filter((a) => a.slug !== article.slug).slice(0, 3);
  return (
    <main id="main">
      <article className="wrap pb-section">
        <header className="pt-6 pb-10 lg:pt-9 lg:pb-14">
          <Breadcrumbs
            trail={[
              { label: "Journal", href: "/blog/" },
              { label: article.title, href: pathTo(article.slug) },
            ]}
            className="text-bronze"
          />
          <h1 className="mt-6 max-w-[22ch] text-title lg:mt-10">{article.title}</h1>
          <p className="mt-5 text-bronze">
            <time dateTime={article.publishedOn}>{formatDate(article.publishedOn)}</time>
          </p>
        </header>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {article.image && (
            <Photo
              image={article.image}
              preload
              sizes="(min-width: 1024px) 36vw, 90vw"
              className="max-h-[75svh] w-full self-start object-cover lg:sticky lg:top-28"
            />
          )}
          <RichText value={article.body} />
        </div>
      </article>

      {more.length > 0 && (
        <aside aria-labelledby="more-articles" className="bg-sand">
          <div className="wrap grid gap-x-16 gap-y-8 py-section lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <h2 id="more-articles" className="text-title">More from the journal</h2>
            <ul className="border-t border-ink/25">
              {more.map((a) => (
                <li key={a.slug} className="border-b border-ink/25">
                  <Link href={pathTo(a.slug)} className="block py-5 font-display text-item transition-colors hover:text-bronze">{a.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}

      <JsonLd data={articleData(article)} />
      <BookingSection />
    </main>
  );
}
