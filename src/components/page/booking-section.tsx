import { Booking } from "@/components/home/booking";
import { getCategories, getHomepage, getPackages, getSettings, getTreatments } from "@/lib/data";

/** The booking composer that closes most pages. `initial` picks the treatment. */
export async function BookingSection({ initial }: { initial?: string }) {
  const [settings, home, categories, treatments, packages] = await Promise.all([
    getSettings(),
    getHomepage(),
    getCategories(),
    getTreatments(),
    getPackages(),
  ]);
  const groups = [
    ...categories.map((c) => ({
      label: c.name,
      items: treatments.filter((t) => t.category.slug === c.slug).map((t) => t.name),
    })),
    { label: "Packages", items: packages.map((p) => `${p.name} package`) },
  ].filter((group) => group.items.length > 0);

  return <Booking content={home.booking} groups={groups} settings={settings} initial={initial} />;
}
