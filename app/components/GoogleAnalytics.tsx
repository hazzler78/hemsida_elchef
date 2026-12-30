import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/ga";

/**
 * Laddar Google Analytics 4 (gtag.js) på alla sidor.
 * Mät-ID:t kommer från src/lib/ga.ts och ägs av Elens Robin Hood.
 */
export function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
