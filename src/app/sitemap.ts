import type { MetadataRoute } from "next";
import { FIXED_PAGES, pathTo } from "@/config/routes";
import { getArticles, getCategories, getPage, getTreatments } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, categories, treatments, articles] = await Promise.all([
    Promise.all(FIXED_PAGES.map(getPage)),
    getCategories(),
    getTreatments(),
    getArticles(),
  ]);
  const visible = [...categories, ...treatments, ...pages, ...articles].filter((item) => !item.seo?.hideFromSearch);
  return [{ url: absoluteUrl("/") }, ...visible.map(({ slug }) => ({ url: absoluteUrl(pathTo(slug)) }))];
}
