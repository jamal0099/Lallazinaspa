import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import type { ImageRef, Seo } from "@/types/content";

type PageSeo = {
  /** Starts and ends with a slash. */
  path: string;
  seo?: Seo | null;
  /** Used when the editor left the search fields empty. */
  title: string;
  description?: string | null;
  image?: ImageRef | null;
  publishedOn?: string;
};

/** Title, description, canonical address and sharing card of one page. */
export async function pageMetadata({ path, seo, title, description, image, publishedOn }: PageSeo): Promise<Metadata> {
  const settings = await getSettings();
  const finalTitle = seo?.title || `${title} | ${settings.legalName}`;
  const finalDescription = seo?.description || description || settings.seo.description || undefined;
  const photo = seo?.image ?? image ?? settings.seo.image;
  const shared = { title: finalTitle, description: finalDescription, url: path, siteName: settings.legalName, locale: "en_AE" };
  return {
    title: finalTitle,
    description: finalDescription,
    alternates: { canonical: path },
    ...(seo?.hideFromSearch && { robots: { index: false, follow: true } }),
    openGraph: {
      ...shared,
      ...(publishedOn ? { type: "article", publishedTime: publishedOn } : { type: "website" }),
      images: photo ? [{ url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }] : undefined,
    },
    twitter: { card: "summary_large_image" },
  };
}
