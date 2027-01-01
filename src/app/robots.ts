import type { MetadataRoute } from "next";
import { absoluteUrl, IS_LIVE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!IS_LIVE) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio/", "/api/"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
