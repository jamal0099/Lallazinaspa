/**
 * Addresses of the old WordPress site that have a successor. Next.js answers
 * them with a permanent redirect (301), so links and Google rankings carry over.
 * The full list is in docs/02-sitemap-and-redirects.md.
 */
export const REDIRECTS: Record<string, string> = {
  "/appointment/": "/contact/",
  "/privacy-policy-2/": "/privacy-policy/",
  "/elementor-3521/": "/about/",
  "/discover-lalla-zina-francais/": "/",
  "/discover-lalla-zina-العربية/": "/",
  "/category/massages/": "/massage-in-abu-dhabi/",
  "/category/body-treatments/": "/hammam-in-abu-dhabi/",
  "/category/body-treatments/moroccan-hammam/": "/hammam-in-abu-dhabi/",
  "/category/facial/": "/facial-in-abu-dhabi/",
  "/category/waxing/": "/blog/",
  "/feed/": "/blog/",
  "/sitemap_index.xml": "/sitemap.xml",
  "/wp-sitemap.xml": "/sitemap.xml",
};

/**
 * Demo and shop pages that came with the old theme. They never held content of
 * the spa, so search engines are told that they are gone for good (410).
 */
export const GONE: RegExp[] = [
  /^\/(cart|checkout|wishlist|wishlist-2|my-account|my-account-2|test|sample-page|sample-page-2|event-details)(\/|$)/,
  /^\/product(\/|$)/,
  /^\/wp-(content|includes|admin|json|login\.php)(\/|$)/,
  /^\/xmlrpc\.php$/,
];

/** Theme previews such as /?schon_header=header-one */
export const GONE_PARAMETERS = /^schon_/;
