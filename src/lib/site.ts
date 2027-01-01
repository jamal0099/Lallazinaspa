/** Public address of the site, used for canonical and social sharing links. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://lallazinaspa.ae").replace(/\/$/, "");

/**
 * Search engines and visitor statistics stay off until this is switched on at
 * launch, so that test versions never compete with the live site.
 */
export const IS_LIVE = process.env.SITE_INDEXABLE === "true";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();
