import type { NextConfig } from "next";

/**
 * PREVIEW_EXPORT=1 writes the site as plain files in `out/`, for sharing a
 * design preview without hosting. Production builds on Vercel do not use it.
 */
const isPreview = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  // The WordPress URLs end in a slash. Keeping that avoids a redirect on every page.
  trailingSlash: true,
  // Next.js cannot combine these two with a static export yet.
  cacheComponents: !isPreview,
  partialPrefetching: !isPreview,
  ...(isPreview && { output: "export" }),
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isPreview,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
