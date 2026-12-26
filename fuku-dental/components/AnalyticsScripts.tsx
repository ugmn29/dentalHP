'use client';

import Script from 'next/script';

const GA_MEASUREMENT_ID = 'G-Z0SLHGM3JF';
const CLARITY_PROJECT_ID = 'va333eq6a7';

export function AnalyticsScripts() {
  return (
    <>
      <Script id="ga4-config" strategy="afterInteractive">
        {`
          (function () {
            if (window.location.origin !== 'https://fshika.com' ||
                window.location.pathname.startsWith('/admin') ||
                !window.hubdentAttribution?.analyticsReady()) return;

            window.fDentalPageInfo = function (href) {
              var url = new URL(href, window.location.origin);
              if (url.origin !== window.location.origin || url.pathname.startsWith('/admin')) return null;
              var clean = new URL(window.location.origin);
              clean.pathname = url.pathname;
              var source = url.searchParams.get('utm_source');
              var medium = url.searchParams.get('utm_medium');
              if (['google','meta','facebook','instagram','yahoo','line','bing'].includes(source)) clean.searchParams.set('utm_source', source);
              if (['cpc','ppc','paid_social','social','organic','referral'].includes(medium)) clean.searchParams.set('utm_medium', medium);
              // Allow only the named recruitment campaign on its own landing page.
              if (url.pathname === '/recruit' && source === 'google' && medium === 'cpc' &&
                  ['utm_source', 'utm_medium', 'utm_campaign'].every(function(k) { return url.searchParams.getAll(k).length === 1; }) &&
                  url.searchParams.get('utm_campaign') === 'toyosu_dh_202701') {
                clean.searchParams.set('utm_campaign', 'toyosu_dh_202701');
              }
              var referrer = '';
              try {
                if (document.referrer) referrer = new URL(document.referrer).origin + '/';
              } catch {}
              return {page_location: clean.href, page_referrer: referrer, page_path: url.pathname};
            };
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){window.dataLayer.push(arguments);};
            var adsOff = {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'};
            try {
              var previous = JSON.parse(window.localStorage?.getItem('fshika-cookie-consent') || 'null');
              if (!window.navigator?.globalPrivacyControl && previous?.analytics !== false &&
                  window.sessionStorage?.getItem('fshika.ga4.v1') !== 'no') {
                window.gtag('consent', 'default', {
                  ...adsOff, region: ['JP'], analytics_storage: 'granted'
                });
              }
            } catch { /* Keep the restrictive default if storage is unavailable. */ }
            window.gtag('consent', 'default', { ...adsOff, analytics_storage: 'denied' });
            window.gtag('set', 'ads_data_redaction', true);
            window.gtag('set', 'allow_google_signals', false);
            window.gtag('set', 'allow_ad_personalization_signals', false);
            window.gtag('js', new Date());
            var page = window.fDentalPageInfo(window.location.href);
            window.gtag('config', '${GA_MEASUREMENT_ID}', {
              ...page, send_page_view: false, allow_google_signals: false,
              allow_ad_personalization_signals: false, cookie_expires: 0,
              cookie_domain: 'none', cookie_prefix: 'fd', cookie_flags: 'SameSite=Lax;Secure'
            });
            window.gtag('event', 'page_view', {...page, send_to: '${GA_MEASUREMENT_ID}'});
            var loader = document.createElement('script');
            loader.async = true;
            loader.referrerPolicy = 'no-referrer';
            loader.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
            document.head.appendChild(loader);
          })();
        `}
      </Script>
      <Script id="microsoft-clarity" strategy="afterInteractive">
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
      </Script>
    </>
  );
}
