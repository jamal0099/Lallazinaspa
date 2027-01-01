import { Booking } from "@/components/home/booking";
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
import {
  getCourses,
  getFeaturedPackages,
  getFeaturedTreatments,
  getHomepage,
  getReviews,
  getSettings,
} from "@/lib/data";

export default async function HomePage() {
  const [settings, home, baths, massages, facials, packages, courses, reviews] = await Promise.all([
    getSettings(),
    getHomepage(),
    getFeaturedTreatments("moroccan-bath"),
    getFeaturedTreatments("massage"),
    getFeaturedTreatments("facial"),
    getFeaturedPackages(),
    getCourses(),
    getReviews(),
  ]);

  const names = (items: { name: string }[]) => items.map((item) => item.name);
  const bookingGroups = [
    { label: "Moroccan bath", items: names(baths) },
    { label: "Packages", items: packages.map((p) => `${p.name} package`) },
    { label: "Massage", items: names(massages) },
    { label: "Facials", items: names(facials) },
  ];

  return (
    <main id="main">
      <Hero hero={home.hero} settings={settings} />
      <Intro intro={home.intro} />
      <Hammam content={home.hammam} treatments={baths} settings={settings} />
      <Massage content={home.massage} treatments={massages} settings={settings} />
      <Facials content={home.facials} treatments={facials} settings={settings} />
      <Packages content={home.packages} packages={packages} courses={courses} settings={settings} />
      <Gallery gallery={home.gallery} />
      <Reviews content={home.reviews} reviews={reviews} settings={settings} />
      <Reasons reasons={home.reasons} />
      <FindUs content={home.location} settings={settings} />
      <Booking content={home.booking} groups={bookingGroups} settings={settings} />
    </main>
  );
}
