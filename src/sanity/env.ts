/**
 * Public identifiers of the Sanity project. They are not secrets: what protects
 * the content is the login to the Studio and the tokens, which stay on the server.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";

/** False until the project is created. The site then shows `src/content`. */
export const isSanityConfigured = projectId !== "";

export const studioPath = "/studio";
