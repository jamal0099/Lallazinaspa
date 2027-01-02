import type { NextConfig } from "next";
import { REDIRECTS } from "./src/config/redirects";

const sanityProject = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

const nextConfig: NextConfig = {
  // The WordPress URLs end in a slash. Keeping that avoids a redirect on every page.
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // The site and the Studio have separate root layouts, so neither can hold the 404 page.
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: sanityProject
      ? [{ protocol: "https", hostname: "cdn.sanity.io", pathname: `/images/${sanityProject}/**` }]
      : [],
  },
  redirects: async () =>
    Object.entries(REDIRECTS).map(([source, destination]) => ({
      source: encodeURI(source),
      destination,
      statusCode: 301 as const,
    })),
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        // The live preview shows the site in a frame on the same address. Nobody else may.
        { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
      ],
    },
  ],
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
