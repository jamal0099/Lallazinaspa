/**
 * The shape of every piece of editable content on the site.
 *
 * These types are the contract between the CMS and the pages. In Stage 5 each
 * one becomes a Sanity schema with the same field names, and the seed files in
 * `src/content` are imported into the CMS as the first published content.
 */

export type ImageRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type PriceOption = {
  /** Session length in minutes. Omitted when the spa has not published one. */
  minutes?: number;
  /** AED before VAT. Omitted means "price on request". */
  price?: number;
};

export type CategorySlug = "moroccan-bath" | "massage" | "facial";

export type Treatment = {
  slug: string;
  name: string;
  /** A category slug. Editors can add new categories in the CMS. */
  category: CategorySlug | (string & {});
  summary: string;
  options: PriceOption[];
  image?: ImageRef;
  featured: boolean;
  order: number;
};

export type SpaPackage = {
  slug: string;
  name: string;
  includes: string[];
  price: number;
  /** Price of the same items bought separately, when the spa advertises one. */
  priceBefore?: number;
  note?: string;
  featured: boolean;
  order: number;
};

export type Course = {
  slug: string;
  name: string;
  sessions: number;
  minutes: number;
  price: number;
  order: number;
};

export type Review = {
  author: string;
  text: string;
  language: "en" | "ar";
  source: "Google";
  featured?: boolean;
};

export type NavItem = { label: string; href: string };

export type OpeningHours = { days: string; opens: string; closes: string };

export type SiteSettings = {
  name: string;
  legalName: string;
  /** International format, digits only, as wa.me expects. */
  whatsapp: string;
  phones: { label: string; display: string; tel: string }[];
  email: string;
  address: string[];
  mapsUrl: string;
  hours: OpeningHours[];
  payment: string;
  vatNote: string;
  social: { instagram: string; facebook: string };
  navigation: NavItem[];
};

export type Homepage = {
  seo: { title: string; description: string; image: ImageRef };
  hero: {
    heading: string;
    text: string;
    primaryCta: string;
    secondaryCta: NavItem;
    image: ImageRef;
  };
  intro: { heading: string; paragraphs: string[]; image: ImageRef };
  hammam: {
    heading: string;
    text: string;
    image: ImageRef;
    stepsHeading: string;
    steps: { title: string; text: string }[];
  };
  massage: { heading: string; text: string };
  facials: { heading: string; text: string };
  packages: {
    heading: string;
    text: string;
    coursesHeading: string;
    coursesText: string;
  };
  gallery: { heading: string; text: string; images: ImageRef[] };
  reviews: { heading: string; linkLabel: string };
  reasons: {
    heading: string;
    image: ImageRef;
    items: { title: string; text: string }[];
  };
  location: { heading: string; text: string };
  booking: { heading: string; text: string };
};
