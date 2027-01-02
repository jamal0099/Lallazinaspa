import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { getClient } from "./client";
import { resolveImages } from "./resolve-images";

/** All content carries one tag: publishing anything refreshes the pages that use it. */
export const CONTENT_TAG = "content";

/**
 * Runs a query and keeps the answer until something is published. The hourly
 * refresh is a safety net in case the publish notification does not arrive.
 * In preview mode nothing is cached and drafts are included.
 */
export async function load<T>(query: string): Promise<T> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife({ stale: 300, revalidate: 3600, expire: 60 * 60 * 24 * 30 });

  const { isEnabled: isPreview } = await draftMode();
  const result = await getClient().fetch(
    query,
    {},
    isPreview ? { perspective: "drafts", stega: true } : undefined,
  );
  if (result === null) {
    throw new Error(`The CMS has no content for this query yet. Import it with "npm run cms:import". Query: ${query.slice(0, 60)}`);
  }
  return resolveImages(result) as T;
}
