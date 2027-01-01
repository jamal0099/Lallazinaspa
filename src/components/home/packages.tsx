import { CourseList } from "@/components/pricing/course-list";
import { PackageCard } from "@/components/pricing/package-card";
import { ButtonLink } from "@/components/ui/button";
import { ScrollButtons } from "@/components/ui/scroll-buttons";
import type { Course, Homepage, SiteSettings, SpaPackage } from "@/types/content";

export function Packages({
  content,
  packages,
  courses,
  settings,
}: {
  content: Homepage["packages"];
  packages: SpaPackage[];
  courses: Course[];
  settings: SiteSettings;
}) {
  return (
    <section id="packages" className="on-black overflow-clip bg-black py-section text-ivory">
      <div className="wrap flex items-end justify-between gap-6">
        <div>
          <h2 className="text-title">{content.heading}</h2>
          <p className="mt-5 max-w-[44ch] text-lead text-sand">{content.text}</p>
        </div>
        <ScrollButtons target="package-list" label="package" className="hidden text-champagne sm:flex xl:hidden" />
      </div>

      <ul
        id="package-list"
        tabIndex={0}
        aria-label={content.heading}
        className="scroller mt-12 flex gap-5 xl:gap-7"
      >
        {packages.map((p) => (
          <PackageCard
            key={p.slug}
            spaPackage={p}
            whatsapp={settings.whatsapp}
            className="w-[78vw] max-w-80 shrink-0 snap-start xl:w-auto xl:max-w-none xl:flex-1"
          />
        ))}
      </ul>

      <div className="wrap mt-10">
        <ButtonLink href="/lalla-zina-packages/" variant="quiet">See all packages</ButtonLink>
      </div>
      <div className="wrap mt-16">
        <CourseList content={content} courses={courses} whatsapp={settings.whatsapp} />
        <p className="mt-5 text-[0.9375rem] text-champagne">{settings.vatNote}</p>
      </div>
    </section>
  );
}
