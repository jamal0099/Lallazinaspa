import type { StructureResolver } from "sanity/structure";
import { schemaTypes, SINGLETONS } from "./schemas";

const iconOf = (name: string) => {
  const type = schemaTypes.find((t) => t.name === name);
  return type && "icon" in type ? type.icon : undefined;
};

/** The menu on the left of the Studio, in the order the spa works with it. */
export const structure: StructureResolver = (S) => {
  const single = (name: string, title: string) =>
    S.listItem().id(name).title(title).icon(iconOf(name)).child(S.document().schemaType(name).documentId(name).title(title));
  const list = (name: string, title: string) => S.documentTypeListItem(name).title(title);

  return S.list()
    .title("Lalla Zina")
    .items([
      list("treatment", "Treatments and prices"),
      list("spaPackage", "Packages"),
      list("course", "Courses of sessions"),
      list("offer", "Offers"),
      S.divider(),
      single("homepage", "Homepage"),
      list("page", "Other pages"),
      single("gallery", "Gallery"),
      list("article", "Journal"),
      list("review", "Guest reviews"),
      list("faq", "Questions and answers"),
      S.divider(),
      list("category", "Treatment categories"),
      list("scrub", "Scrubs and clays"),
      S.divider(),
      single("settings", "Contact and settings"),
    ]);
};

export { SINGLETONS };
