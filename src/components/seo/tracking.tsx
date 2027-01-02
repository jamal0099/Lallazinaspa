import Script from "next/script";
import { IS_LIVE } from "@/lib/site";
import type { SiteSettings } from "@/types/content";
import { TrackClicks } from "./track-clicks";

/** An id goes into a script, so only the exact shape of an id is let through. */
const valid = (id: string | null, pattern: RegExp) => (id && pattern.test(id) ? id : null);

/**
 * Google Tag Manager, Google Analytics and Meta Pixel, each switched on by its
 * id in the CMS. Nothing loads on test versions of the site.
 */
export function Tracking({ tracking }: { tracking: SiteSettings["tracking"] }) {
  if (!IS_LIVE) return null;
  const gtm = valid(tracking.googleTagManager, /^GTM-[A-Z0-9]+$/);
  const ga = valid(tracking.googleAnalytics, /^GT?-[A-Z0-9]+$/);
  const pixel = valid(tracking.metaPixel, /^\d{10,20}$/);

  return (
    <>
      <TrackClicks />
      {gtm && (
        <Script id="gtm">
          {`(function(w,d,i){w.dataLayer=w.dataLayer||[];w.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+i;d.head.appendChild(s)})(window,document,'${gtm}')`}
        </Script>
      )}
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
          <Script id="ga">
            {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${ga}')`}
          </Script>
        </>
      )}
      {pixel && (
        <Script id="meta-pixel">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixel}');fbq('track','PageView')`}
        </Script>
      )}
    </>
  );
}
