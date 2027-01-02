import type { Metadata } from "next";
import { SiteDocument } from "@/components/layout/site-document";
import { NotFoundContent } from "@/components/page/not-found-content";
import { getSettings } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found | Lalla Zina", robots: { index: false } };

/** For addresses that match no route at all. It replaces the whole document. */
export default async function GlobalNotFound() {
  const settings = await getSettings();
  return (
    <SiteDocument settings={settings}>
      <NotFoundContent settings={settings} />
    </SiteDocument>
  );
}
