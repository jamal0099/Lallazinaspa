import "server-only";
import { createClient, type SanityClient } from "next-sanity";
import { apiVersion, dataset, projectId, studioPath } from "./env";

/** Text that the site computes with. Preview markers inside it would break things. */
const NOT_MARKED = new Set([
  "whatsapp", "tel", "email", "href", "language", "opens", "closes", "days", "topic",
  "googleTagManager", "googleAnalytics", "metaPixel", "seo",
]);

let client: SanityClient | undefined;

/**
 * Reads from Sanity on the server. The token never reaches the browser: this
 * module fails the build if a client component imports it.
 */
export function getClient() {
  client ??= createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false, // Next.js keeps the cache, and it must be fresh after a publish.
    token: process.env.SANITY_API_READ_TOKEN,
    perspective: "published",
    stega: {
      enabled: false,
      studioUrl: studioPath,
      filter: (props) =>
        !props.sourcePath.some((part) => typeof part === "string" && NOT_MARKED.has(part)) && props.filterDefault(props),
    },
  });
  return client;
}
