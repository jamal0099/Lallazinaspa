import { article, faq, page, review } from "./editorial";
import { gallery } from "./gallery";
import { navItem, photo, priceOption, richText, seo } from "./objects";
import { homepage, settings } from "./singletons";
import { category, course, offer, scrub, spaPackage, treatment } from "./treatments";

export const schemaTypes = [
  settings, homepage, gallery, page,
  category, treatment, spaPackage, course, offer, scrub,
  review, faq, article,
  photo, seo, priceOption, navItem, richText,
];

/** One document each, with a fixed id. They cannot be duplicated or deleted. */
export const SINGLETONS = ["settings", "homepage", "gallery"];
