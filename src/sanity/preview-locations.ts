import { defineDocuments, defineLocations, type PresentationPluginOptions } from "sanity/presentation";

type Resolve = NonNullable<PresentationPluginOptions["resolve"]>;

const atSlug = (titleField: string) =>
  defineLocations({
    select: { title: titleField, slug: "slug.current" },
    resolve: (doc) => ({
      locations: doc?.slug ? [{ title: doc.title || "Page", href: `/${doc.slug}/` }] : [],
    }),
  });

const at = (title: string, href: string) => defineLocations({ locations: [{ title, href }] });

/** Tells the live preview on which page each document appears. */
export const locations: Resolve["locations"] = {
  homepage: at("Homepage", "/"),
  settings: at("Every page", "/contact/"),
  gallery: at("Gallery", "/gallery/"),
  page: atSlug("heading"),
  category: atSlug("name"),
  treatment: atSlug("name"),
  article: atSlug("title"),
  spaPackage: at("Packages", "/lalla-zina-packages/"),
  course: at("Packages", "/lalla-zina-packages/"),
  offer: at("Offers", "/offers/"),
  scrub: at("Scrubs and clays", "/hammam-scrubs/"),
  review: at("Homepage", "/"),
  faq: at("Questions", "/faq/"),
};

/** And the other way round: which document to open for the page on screen. */
export const mainDocuments: Resolve["mainDocuments"] = defineDocuments([
  { route: "/", type: "homepage" },
  {
    route: "/:slug",
    filter: `_type in ["page", "category", "treatment", "article"] && slug.current == $slug`,
  },
]);
