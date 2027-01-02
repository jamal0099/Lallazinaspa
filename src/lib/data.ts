import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { FixedPage } from "@/config/routes";
import { articles } from "@/content/articles";
import { categories } from "@/content/categories";
import { faqs } from "@/content/faqs";
import { galleryImages } from "@/content/gallery";
import { homepage } from "@/content/homepage";
import { offers } from "@/content/offers";
import { pages } from "@/content/pages";
import { reviews } from "@/content/reviews";
import { scrubs } from "@/content/scrubs";
import { settings } from "@/content/settings";
import { courses, packages, treatments } from "@/content/treatments";
import { isSanityConfigured } from "@/sanity/env";
import { CONTENT_TAG, load } from "@/sanity/load";
import * as q from "@/sanity/queries";
import type {
  Article,
  Category,
  Course,
  Faq,
  Homepage,
  ImageRef,
  Offer,
  Page,
  Review,
  Scrub,
  SiteSettings,
  SpaPackage,
  Treatment,
} from "@/types/content";

/**
 * The only module that knows where content comes from. With a Sanity project
 * connected, everything is read from the CMS. Without one, the site shows the
 * starting content in `src/content`, which is also what gets imported.
 */
const read = <T>(query: string, start: T): Promise<T> =>
  isSanityConfigured ? load<T>(query) : Promise.resolve(start);

export const getSettings = () => read<SiteSettings>(q.settingsQuery, settings);
export const getHomepage = () => read<Homepage>(q.homepageQuery, homepage);
export const getCategories = () => read<Category[]>(q.categoriesQuery, categories);
export const getTreatments = () => read<Treatment[]>(q.treatmentsQuery, treatments);
export const getPackages = () => read<SpaPackage[]>(q.packagesQuery, packages);
export const getCourses = () => read<Course[]>(q.coursesQuery, courses);
export const getScrubs = () => read<Scrub[]>(q.scrubsQuery, scrubs);
export const getReviews = () => read<Review[]>(q.reviewsQuery, reviews);
export const getFaqs = () => read<Faq[]>(q.faqsQuery, faqs);
export const getArticles = () => read<Article[]>(q.articlesQuery, articles);
export const getGallery = () => read<ImageRef[]>(q.galleryQuery, galleryImages);

export async function getPage(slug: FixedPage) {
  const page = (await read<Page[]>(q.pagesQuery, pages)).find((p) => p.slug === slug);
  if (!page) throw new Error(`The CMS has no "${slug}" page. Import it with "npm run cms:import".`);
  return page;
}

/** Offers that run today in Abu Dhabi. Looked at again every hour. */
export async function getCurrentOffers() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife({ stale: 300, revalidate: 3600, expire: 60 * 60 * 24 });
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai" }).format(new Date());
  const all = await read<Offer[]>(q.offersQuery, offers);
  return all.filter((o) => (!o.startsOn || o.startsOn <= today) && (!o.endsOn || o.endsOn >= today));
}
