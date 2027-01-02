import { BookingSection } from "@/components/page/booking-section";
import { NicheHeader } from "@/components/page/niche-header";
import { CourseList } from "@/components/pricing/course-list";
import { PackageCard } from "@/components/pricing/package-card";
import { getCourses, getHomepage, getPackages, getPage, getSettings } from "@/lib/data";
import { fixedPageMetadata } from "@/lib/page-meta";

export const generateMetadata = () => fixedPageMetadata("lalla-zina-packages");

export default async function PackagesPage() {
  const [page, packages, courses, home, settings] = await Promise.all([
    getPage("lalla-zina-packages"),
    getPackages(),
    getCourses(),
    getHomepage(),
    getSettings(),
  ]);
  return (
    <main id="main">
      <NicheHeader trail={[{ label: "Packages", href: "/lalla-zina-packages/" }]} heading={page.heading} intro={page.intro} image={page.image} />
      <section className="on-black bg-black pb-section text-ivory">
        <div className="wrap">
          <ul className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((p) => (
              <PackageCard key={p.slug} spaPackage={p} whatsapp={settings.whatsapp} headingLevel="h2" />
            ))}
          </ul>
          <p className="mt-6 text-[0.9375rem] text-champagne">{settings.vatNote}</p>
          <div className="mt-20">
            <CourseList content={home.packages} courses={courses} whatsapp={settings.whatsapp} headingLevel="h2" />
          </div>
        </div>
      </section>
      <BookingSection initial={packages[0] && `${packages[0].name} package`} />
    </main>
  );
}
