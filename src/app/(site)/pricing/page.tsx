import { PageHeader } from "@/components/page/page-header";
import { CourseList } from "@/components/pricing/course-list";
import { TreatmentRows } from "@/components/treatments/treatment-rows";
import { MoreLink } from "@/components/ui/more-link";
import { packageMessage, whatsappUrl } from "@/lib/booking";
import { getCategories, getCourses, getHomepage, getPackages, getPage, getSettings, getTreatments } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { fixedPageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => fixedPageMetadata("pricing");

export default async function PricingPage() {
  const [page, categories, treatments, packages, courses, home, settings] = await Promise.all([
    getPage("pricing"),
    getCategories(),
    getTreatments(),
    getPackages(),
    getCourses(),
    getHomepage(),
    getSettings(),
  ]);
  const sections = categories
    .map((category) => ({ category, items: treatments.filter((t) => t.category.slug === category.slug) }))
    .filter(({ items }) => items.length > 0);

  return (
    <main id="main">
      <PageHeader trail={[{ label: "Price list", href: "/pricing/" }]} heading={page.heading} intro={page.intro}>
        <p className="mt-3 text-ink-soft">{settings.vatNote}</p>
        <nav aria-label="On this page" className="mt-7">
          <ul className="flex flex-wrap gap-2.5">
            {[...sections.map(({ category }) => ({ id: category.slug, label: category.name })), { id: "packages", label: "Packages" }].map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-11 items-center border border-bronze/50 px-4 transition-colors hover:border-gold hover:bg-gold">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {sections.map(({ category, items }) => (
        <section key={category.slug} id={category.slug} className="border-t border-stone">
          <div className="wrap grid gap-x-16 gap-y-8 py-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:py-20">
            <div>
              <h2 className="text-title">{category.name}</h2>
              <MoreLink category={category} className="mt-3 text-bronze decoration-bronze" />
            </div>
            <TreatmentRows treatments={items} whatsapp={settings.whatsapp} />
          </div>
        </section>
      ))}

      <section id="packages" className="on-black bg-black py-section text-ivory">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <h2 className="text-[2.125rem] leading-tight">{home.packages.heading}</h2>
            <ul className="border-t border-champagne/30">
              {packages.map((p) => (
                <li key={p.slug} className="border-b border-champagne/30">
                  <a
                    href={whatsappUrl(settings.whatsapp, packageMessage(p.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5"
                  >
                    <span className="font-display text-item transition-colors group-hover:text-gold">{p.name}</span>
                    <span className="pt-1 text-right font-medium whitespace-nowrap tabular-nums">{formatPrice(p.price)}</span>
                    <span className="max-w-[46ch] text-sand">{p.includes.join(" + ")}</span>
                    <span className="self-end text-right text-champagne underline decoration-1 underline-offset-4 group-hover:text-gold">
                      Book<span className="sr-only"> the {p.name} package on WhatsApp</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-20">
            <CourseList content={home.packages} courses={courses} whatsapp={settings.whatsapp} headingLevel="h2" />
          </div>
        </div>
      </section>
    </main>
  );
}
