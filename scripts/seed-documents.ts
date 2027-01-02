import path from "node:path";
import { articles } from "../src/content/articles";
import { categories } from "../src/content/categories";
import { faqs } from "../src/content/faqs";
import { galleryImages } from "../src/content/gallery";
import { homepage } from "../src/content/homepage";
import { offers } from "../src/content/offers";
import { pages } from "../src/content/pages";
import { reviews } from "../src/content/reviews";
import { scrubs } from "../src/content/scrubs";
import { settings } from "../src/content/settings";
import { courses, packages, treatments, unconfirmedPackages } from "../src/content/treatments";
import type { ImageRef, NavItem, RitualStep, Seo } from "../src/types/content";

/** Turns `src/content` into the documents that are imported into Sanity. */

export type SeedDocument = { _id: string; _type: string } & Record<string, unknown>;

const keyed = <T extends object>(type: string, items: T[]) =>
  items.map((item, i) => ({ _type: type, _key: `k${i}`, ...item }));

const photo = (image: ImageRef | null | undefined) =>
  image
    ? {
        _type: "photo",
        alt: image.alt,
        _sanityAsset: `image@file://${path.resolve("public", image.src.slice(1))}`,
      }
    : undefined;

const photos = (list: ImageRef[]) => list.map((image, i) => ({ _key: `k${i}`, ...photo(image) }));
const slug = (current: string) => ({ _type: "slug", current });
const ref = (id: string) => ({ _type: "reference", _ref: id });
const steps = (list: RitualStep[]) => keyed("step", list);
const nav = (item: NavItem) => ({ _type: "navItem", ...item });
const seo = (value: Seo | null) => value && { _type: "seo", ...value, image: photo(value.image) };
const categoryId = (value: string) => `category-${value}`;

/** Sanity stores missing values by leaving the field out. */
function compact<T>(value: T): T {
  if (Array.isArray(value)) return value.map(compact) as T;
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([, v]) => v !== null && v !== undefined)
      .map(([k, v]) => [k, compact(v)]),
  ) as T;
}

const packageDoc = ({ slug: id, ...p }: (typeof packages)[number], prefix = ""): SeedDocument => ({
  _id: `${prefix}package-${id}`,
  _type: "spaPackage",
  ...p,
});

export function seedDocuments(): SeedDocument[] {
  const { hero, intro, hammam, massage, facials, gallery, reasons } = homepage;
  const inCategory = <T extends { category: string }>(section: T) => ({
    ...section,
    category: ref(categoryId(section.category)),
  });

  const documents: SeedDocument[] = [
    {
      ...settings,
      _id: "settings",
      _type: "settings",
      phones: keyed("phone", settings.phones),
      hours: keyed("openingHours", settings.hours),
      navigation: keyed("navItem", settings.navigation),
      footerNavigation: keyed("navItem", settings.footerNavigation),
      seo: seo(settings.seo),
    },
    {
      ...homepage,
      _id: "homepage",
      _type: "homepage",
      seo: seo(homepage.seo),
      hero: { ...hero, secondaryCta: nav(hero.secondaryCta), image: photo(hero.image) },
      intro: { ...intro, image: photo(intro.image) },
      hammam: { ...inCategory(hammam), image: photo(hammam.image), steps: steps(hammam.steps) },
      massage: inCategory(massage),
      facials: inCategory(facials),
      gallery: { ...gallery, images: photos(gallery.images) },
      reasons: { ...reasons, image: photo(reasons.image), items: steps(reasons.items) },
    },
    { _id: "gallery", _type: "gallery", images: photos(galleryImages) },
    ...pages.map((p) => ({
      ...p,
      _id: `page-${p.slug}`,
      _type: "page",
      slug: slug(p.slug),
      image: photo(p.image),
      seo: seo(p.seo),
    })),
    ...categories.map((c) => ({
      ...c,
      _id: categoryId(c.slug),
      _type: "category",
      slug: slug(c.slug),
      image: photo(c.image),
      steps: steps(c.steps),
      seo: seo(c.seo),
    })),
    ...treatments.map((t) => ({
      ...t,
      _id: `treatment-${t.slug}`,
      _type: "treatment",
      slug: slug(t.slug),
      category: ref(categoryId(t.category.slug)),
      options: keyed("priceOption", t.options),
      image: photo(t.image),
      gallery: photos(t.gallery),
      seo: seo(t.seo),
    })),
    ...packages.map((p) => packageDoc(p)),
    ...unconfirmedPackages.map((p) => packageDoc(p, "drafts.")),
    ...courses.map(({ slug: id, ...c }) => ({ ...c, _id: `course-${id}`, _type: "course" })),
    ...offers.map(({ slug: id, ...o }) => ({ ...o, _id: `offer-${id}`, _type: "offer", image: photo(o.image) })),
    ...scrubs.map(({ slug: id, ...s }) => ({ ...s, _id: `scrub-${id}`, _type: "scrub", image: photo(s.image) })),
    ...reviews.map((r) => ({ ...r, _id: `review-${r.order}`, _type: "review" })),
    ...faqs.map((f) => ({ ...f, _id: `faq-${f.order}`, _type: "faq" })),
    ...articles.map((a) => ({
      ...a,
      _id: `article-${a.slug}`,
      _type: "article",
      slug: slug(a.slug),
      image: photo(a.image),
      seo: seo(a.seo),
    })),
  ];
  return documents.map(compact);
}
