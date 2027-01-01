import type { Metadata, Viewport } from "next";
import { Albert_Sans, Amiri, Bellefair } from "next/font/google";
import { ArchDefs } from "@/components/brand/arch";
import { BookingBar } from "@/components/layout/booking-bar";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getHomepage, getSettings } from "@/lib/data";
import { IS_INDEXABLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const bellefair = Bellefair({ weight: "400", subsets: ["latin"], variable: "--font-bellefair" });
const albert = Albert_Sans({ subsets: ["latin"], variable: "--font-albert" });
const amiri = Amiri({ weight: "400", subsets: ["arabic"], variable: "--font-amiri", preload: false });

export async function generateMetadata(): Promise<Metadata> {
  const [{ seo }, settings] = await Promise.all([getHomepage(), getSettings()]);
  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title,
    description: seo.description,
    alternates: { canonical: "/" },
    robots: IS_INDEXABLE ? undefined : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: settings.legalName,
      title: seo.title,
      description: seo.description,
      url: "/",
      locale: "en_AE",
      images: [{ url: seo.image.src, width: seo.image.width, height: seo.image.height, alt: seo.image.alt }],
    },
  };
}

export const viewport: Viewport = { themeColor: "#000000", viewportFit: "cover" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await getSettings();
  return (
    <html lang="en" className={`${bellefair.variable} ${albert.variable} ${amiri.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 bg-gold px-5 py-3 text-black focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <ArchDefs />
        <Header settings={settings} />
        {children}
        <Footer settings={settings} />
        <BookingBar settings={settings} />
      </body>
    </html>
  );
}
