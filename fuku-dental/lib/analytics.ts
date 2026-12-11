import { analyticsUrl } from './reservation-attribution';

type AnalyticsValue = string | number | boolean | null | undefined;

type AnalyticsParams = Record<string, AnalyticsValue>;

const GA_MEASUREMENT_ID = 'G-Z0SLHGM3JF';

function getAnalyticsWindow() {
  if (typeof window === 'undefined') {
    return null;
  }

  return window as Window & {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  };
}

export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
  const analyticsWindow = getAnalyticsWindow();

  if (!analyticsWindow) {
    return;
  }

  analyticsWindow.gtag?.('event', eventName, {
    ...params,
    page_location: analyticsUrl(window.location.href),
    page_referrer: document.referrer ? analyticsUrl(document.referrer) : '',
  });
  analyticsWindow.clarity?.('event', eventName);
}

export function trackPageView(path: string) {
  const analyticsWindow = getAnalyticsWindow();

  if (!analyticsWindow) {
    return;
  }

  const cleanUrl = analyticsUrl(path);
  if (!cleanUrl) return;
  const cleanPath = new URL(cleanUrl);
  analyticsWindow.gtag?.('config', GA_MEASUREMENT_ID, {
    page_path: cleanPath.pathname + cleanPath.search,
    page_location: cleanUrl,
    page_referrer: document.referrer ? analyticsUrl(document.referrer) : '',
  });
}

export function trackContactClick({
  method,
  linkUrl,
  ctaText,
  ctaLocation,
}: {
  method: 'web_reservation' | 'phone';
  linkUrl: string;
  ctaText: string;
  ctaLocation: string;
}) {
  const eventName = method === 'web_reservation' ? 'web_reservation_click' : 'phone_click';

  trackEvent(eventName, {
    contact_method: method,
    link_url: analyticsUrl(linkUrl),
    cta_text: ctaText,
    cta_location: ctaLocation,
    page_path: typeof window === 'undefined' ? undefined : window.location.pathname,
  });
}

