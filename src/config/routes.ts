/** Pages with their own layout. Each has a "page" document for its texts. */
export const FIXED_PAGES = [
  "about",
  "lalla-zina-packages",
  "offers",
  "pricing",
  "gallery",
  "contact",
  "faq",
  "blog",
  "hammam-scrubs",
  "privacy-policy",
] as const;

export type FixedPage = (typeof FIXED_PAGES)[number];

/** Addresses that editors cannot give to a treatment, category or article. */
export const RESERVED_SLUGS: string[] = [...FIXED_PAGES, "studio", "api", "images", "product", "category", "wp-content"];

export const pathTo = (slug: string) => `/${slug}/`;
