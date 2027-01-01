import { Albert_Sans, Amiri, Bellefair } from "next/font/google";
import type { ReactNode } from "react";
import { ArchDefs } from "@/components/brand/arch";
import type { SiteSettings } from "@/types/content";
import { BookingBar } from "./booking-bar";
import { Footer } from "./footer";
import { Header } from "./header";

const bellefair = Bellefair({ weight: "400", subsets: ["latin"], variable: "--font-bellefair" });
const albert = Albert_Sans({ subsets: ["latin"], variable: "--font-albert" });
const amiri = Amiri({ weight: "400", subsets: ["arabic"], variable: "--font-amiri", preload: false });

/** The whole HTML document around a page. Also used by the "not found" page. */
export function SiteDocument({ settings, children }: { settings: SiteSettings; children: ReactNode }) {
  return (
    <html lang="en" className={`${bellefair.variable} ${albert.variable} ${amiri.variable}`} data-scroll-behavior="smooth">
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
