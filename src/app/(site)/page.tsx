import type { Metadata } from "next";
import { Facials } from "@/components/home/facials";
import { FindUs } from "@/components/home/find-us";
import { Gallery } from "@/components/home/gallery";
import { Hammam } from "@/components/home/hammam";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { Massage } from "@/components/home/massage";
import { Packages } from "@/components/home/packages";
import { Reasons } from "@/components/home/reasons";
import { Reviews } from "@/components/home/reviews";
import { BookingSection } from "@/components/page/booking-section";
import {
  getCategories,
  getCourses,
  getHomepage,
  getPackages,
  getReviews,
  getSettings,
  getTreatments,
} from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { seo, hero } = await getHomepage();
  return pageMetadata({ path: "/", seo, title: hero.heading, description: hero.text, image: hero.image });
}

export default async function HomePage() {
  const [settings, home, categories, treatments, packages, courses, reviews] = await Promise.all([
    getSettings(),
    getHomepage(),
    getCategories(),
    getTreatments(),
    getPackages(),
    getCourses(),
    getReviews(),
  ]);

  /** What a homepage section needs to list one category. */
  const inCategory = (slug: string) => ({
    category: categories.find((c) => c.slug === slug),
    treatments: treatments.filter((t) => t.category.slug === slug && t.featured),
    settings,
  });

  return (
    <main id="main">
      <Hero hero={home.hero} settings={settings} />
      <Intro intro={home.intro} />
      <Hammam content={home.hammam} {...inCategory(home.hammam.category)} />
      <Massage content={home.massage} {...inCategory(home.massage.category)} />
      <Facials content={home.facials} {...inCategory(home.facials.category)} />
      <Packages content={home.packages} packages={packages.filter((p) => p.featured)} courses={courses} settings={settings} />
      <Gallery gallery={home.gallery} />
      <Reviews content={home.reviews} reviews={reviews} settings={settings} />
      <Reasons reasons={home.reasons} />
      <FindUs content={home.location} settings={settings} />
      <BookingSection />
    </main>
  );
}
