import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/views/article-view";
import { CategoryView } from "@/components/views/category-view";
import { TreatmentView } from "@/components/views/treatment-view";
import { pathTo } from "@/config/routes";
import { getArticles, getCategories, getTreatments } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

/**
 * Categories, treatments and articles share the top level, as they did on the
 * old site. Anything added in the CMS gets its page here without new code.
 */
async function find(slug: string) {
  const [categories, treatments, articles] = await Promise.all([getCategories(), getTreatments(), getArticles()]);
  const category = categories.find((c) => c.slug === slug);
  if (category) return { type: "category" as const, category };
  const treatment = treatments.find((t) => t.slug === slug);
  if (treatment) return { type: "treatment" as const, treatment };
  const article = articles.find((a) => a.slug === slug);
  if (article) return { type: "article" as const, article };
  return null;
}

export async function generateStaticParams() {
  const lists = await Promise.all([getCategories(), getTreatments(), getArticles()]);
  return lists.flat().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = await find(slug);
  if (!found) return { title: "Page not found" };
  const path = pathTo(slug);
  if (found.type === "category") {
    const { seo, heading, intro, image } = found.category;
    return pageMetadata({ path, seo, title: heading, description: intro, image });
  }
  if (found.type === "treatment") {
    const { seo, name, summary, image } = found.treatment;
    return pageMetadata({ path, seo, title: name, description: summary, image });
  }
  const { seo, title, excerpt, image, publishedOn } = found.article;
  return pageMetadata({ path, seo, title, description: excerpt, image, publishedOn });
}

export default async function ContentPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const found = await find(slug);
  if (!found) notFound();
  if (found.type === "category") return <CategoryView category={found.category} />;
  if (found.type === "treatment") return <TreatmentView treatment={found.treatment} />;
  return <ArticleView article={found.article} />;
}
