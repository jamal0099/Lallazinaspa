import { pathTo, type FixedPage } from "@/config/routes";
import { getPage } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

/** `generateMetadata` for a page whose texts are in a "page" document. */
export async function fixedPageMetadata(slug: FixedPage) {
  const page = await getPage(slug);
  return pageMetadata({ path: pathTo(slug), seo: page.seo, title: page.heading, description: page.intro, image: page.image });
}
