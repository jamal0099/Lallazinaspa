import type { Metadata, Viewport } from "next";
import { draftMode } from "next/headers";
import { PreviewTools } from "@/components/layout/preview-tools";
import { SiteDocument } from "@/components/layout/site-document";
import { JsonLd } from "@/components/seo/json-ld";
import { Tracking } from "@/components/seo/tracking";
import { getSettings } from "@/lib/data";
import { IS_LIVE, SITE_URL } from "@/lib/site";
import { spaData } from "@/lib/structured-data";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(!IS_LIVE && { robots: { index: false, follow: false } }),
};

/**
 * Every page is complete before it is sent. This is also what lets an address
 * that does not exist answer with a real 404 instead of a 200.
 */
export const ensureStatic = "navigation";

export const viewport: Viewport = { themeColor: "#000000", viewportFit: "cover" };

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const [settings, { isEnabled: isPreview }] = await Promise.all([getSettings(), draftMode()]);
  return (
    <SiteDocument settings={settings}>
      {children}
      <JsonLd data={spaData(settings)} />
      {isPreview ? <PreviewTools /> : <Tracking tracking={settings.tracking} />}
    </SiteDocument>
  );
}
