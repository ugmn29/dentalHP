'use client';

import Script from 'next/script';
import { CLICK_IDS_ENABLED } from '@/lib/reservation-attribution';

const GA_MEASUREMENT_ID = 'G-Z0SLHGM3JF';
const CLARITY_PROJECT_ID = 'va333eq6a7';

export function AnalyticsScripts() {
  return (
    <>
      <Script id="ga4-config" strategy="afterInteractive">
        {`
          if (window.hubdentAttribution?.analyticsReady()) {
          window.dataLayer = window.dataLayer || [];
          window.gtag = function(){window.dataLayer.push(arguments);};
          window.gtag('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            wait_for_update: 500
          });
          window.gtag('set', 'ads_data_redaction', true);
          window.gtag('js', new Date());
          window.gtag('config', '${GA_MEASUREMENT_ID}', {
            page_location: window.hubdentAttribution.analyticsUrl(window.location.href),
            page_referrer: document.referrer ? window.hubdentAttribution.analyticsUrl(document.referrer) : '',
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });
          var loader = document.createElement('script');
          loader.async = true;
          loader.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
          document.head.appendChild(loader);
          }
        `}
      </Script>
      {/* Clarity captures clicked URLs; strict text masking does not redact them. */}
      {!CLICK_IDS_ENABLED && <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          if (window.hubdentAttribution?.analyticsReady() && !['localhost', '127.0.0.1', '::1'].includes(window.location.hostname)) {
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              c[a]('consentv2', {
                ad_Storage: 'denied',
                analytics_Storage: 'denied'
              });
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
          }
        `}
      </Script>}
    </>
  );
}
