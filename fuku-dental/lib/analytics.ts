type AnalyticsValue = string | number | boolean | null | undefined;

type AnalyticsParams = Record<string, AnalyticsValue>;

const GA_MEASUREMENT_ID = 'G-Z0SLHGM3JF';

function getAnalyticsWindow() {
  if (typeof window === 'undefined') {
    return null;
  }

  return window as Window & {
    fDentalPageInfo?: (href: string) => AnalyticsParams | null;
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  };
}

export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
  const analyticsWindow = getAnalyticsWindow();

  if (!analyticsWindow) {
    return;
  }

  const page = analyticsWindow.fDentalPageInfo?.(window.location.href);
  if (page && eventName === 'web_reservation_click') {
    analyticsWindow.gtag?.('event', eventName, {
      ...params, ...page, send_to: GA_MEASUREMENT_ID,
    });
  }
  analyticsWindow.clarity?.('event', eventName);
}

export function trackPageView(path: string) {
  const analyticsWindow = getAnalyticsWindow();

  if (!analyticsWindow) {
    return;
  }

  const page = analyticsWindow.fDentalPageInfo?.(path);
  if (page) analyticsWindow.gtag?.('event', 'page_view', { ...page, send_to: GA_MEASUREMENT_ID });
}

export function trackContactClick({
  method,
  ctaText,
  ctaLocation,
}: {
  method: 'web_reservation' | 'phone';
  ctaText: string;
  ctaLocation: string;
}) {
  const eventName = method === 'web_reservation' ? 'web_reservation_click' : 'phone_click';

  trackEvent(eventName, {
    contact_method: method,
    link_url: method === 'web_reservation' ? 'https://hubdent.net/web-booking' : undefined,
    cta_text: ctaText,
    cta_location: ctaLocation,
  });
}

