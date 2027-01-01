/** Public address of the site, used for canonical and social sharing links. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lallazinaspa.ae";

/**
 * Search engines are kept out until this is switched on at launch, so that the
 * prototype never competes with the live WordPress site.
 */
export const IS_INDEXABLE = process.env.SITE_INDEXABLE === "true";
