import type { PortableTextBlock } from "next-sanity";
import type { FixedPage } from "@/config/routes";

/**
 * The shape of every piece of editable content on the site, and the contract
 * between the CMS and the pages. The schemas in `src/sanity/schemas` use the
 * same field names and the queries in `src/sanity/queries.ts` return exactly
 * these types (`npm test` checks that they do).
 */

export type ImageRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Point of interest, 0 to 1 from the top left. Set with "Edit hotspot". */
  focus?: { x: number; y: number } | null;
};

/** Paragraphs, headings and lists, with photographs between them. */
export type RichText = (PortableTextBlock | (ImageRef & { _type: "photo"; _key: string }))[];

export type Seo = {
  title?: string | null;
  description?: string | null;
  image?: ImageRef | null;
  hideFromSearch?: boolean | null;
};

export type PriceOption = {
  /** Session length in minutes. Empty when the spa has not published one. */
  minutes?: number | null;
  /** AED before VAT. Empty means "price on request". */
  price?: number | null;
};

export type RitualStep = { title: string; text: string };

export type Category = {
  slug: string;
  name: string;
  /** Heading of the page, e.g. "The Moroccan bath" for "Moroccan bath". */
  heading: string;
  intro: string;
  image: ImageRef | null;
  stepsHeading: string | null;
  steps: RitualStep[];
  showScrubs: boolean;
  order: number;
  seo: Seo | null;
};

export type Treatment = {
  slug: string;
  name: string;
  category: { slug: string; name: string };
  summary: string;
  body: RichText;
  options: PriceOption[];
  image: ImageRef | null;
  gallery: ImageRef[];
  featured: boolean;
  order: number;
  seo: Seo | null;
};

export type SpaPackage = {
  slug: string;
  name: string;
  includes: string[];
  price: number;
  /** Price of the same items bought separately, when the spa advertises one. */
  priceBefore: number | null;
  note: string | null;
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

export type Offer = {
  slug: string;
  title: string;
  text: string;
  price: number | null;
  priceBefore: number | null;
  image: ImageRef | null;
  /** Calendar dates, e.g. "2027-03-31". Empty means no limit. */
  startsOn: string | null;
  endsOn: string | null;
  order: number;
};

export type Scrub = {
  slug: string;
  name: string;
  origin: string | null;
  text: string;
  image: ImageRef | null;
  order: number;
};

export type Review = {
  author: string;
  text: string;
  language: "en" | "ar" | "fr";
  source: string;
  featured: boolean;
  order: number;
};

export type Faq = {
  question: string;
  answer: RichText;
  topic: string;
  order: number;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  publishedOn: string;
  image: ImageRef | null;
  body: RichText;
  seo: Seo | null;
};

/** Headings, intro and search details of the pages with a fixed layout. */
export type Page = {
  slug: FixedPage;
  heading: string;
  intro: string | null;
  image: ImageRef | null;
  body: RichText;
  seo: Seo | null;
};

export type NavItem = { label: string; href: string };

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

/** Times on the 24-hour clock, e.g. "22:00". */
export type OpeningHours = { days: Weekday[]; opens: string; closes: string };

export type SiteSettings = {
  name: string;
  legalName: string;
  /** International format, digits only, as wa.me expects. */
  whatsapp: string;
  phones: { label: string; display: string; tel: string }[];
  email: string;
  address: string[];
  mapsUrl: string;
  location: { lat: number; lng: number } | null;
  hours: OpeningHours[];
  payment: string;
  vatNote: string;
  social: { instagram: string | null; facebook: string | null };
  navigation: NavItem[];
  footerNavigation: NavItem[];
  tracking: {
    googleTagManager: string | null;
    googleAnalytics: string | null;
    metaPixel: string | null;
  };
  seo: Seo;
};

export type Homepage = {
  seo: Seo | null;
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
    /** Slug of the category whose treatments the section lists. */
    category: string;
    stepsHeading: string;
    steps: RitualStep[];
  };
  massage: { heading: string; text: string; category: string };
  facials: { heading: string; text: string; category: string };
  packages: {
    heading: string;
    text: string;
    coursesHeading: string;
    coursesText: string;
  };
  gallery: { heading: string; text: string; images: ImageRef[] };
  reviews: { heading: string; linkLabel: string };
  reasons: { heading: string; image: ImageRef; items: RitualStep[] };
  location: { heading: string; text: string };
  booking: { heading: string; text: string };
};
