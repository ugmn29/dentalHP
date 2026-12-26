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

// This contact button is shared by applicants and visitors, not a completed application.
// No message, applicant data, outbound URL or raw search parameters are accepted here.
export function trackRecruitLineClick() {
  sendRecruitEvent('recruit_line_click');
}

export function trackRecruitReceipt(receipt: {
  accepted: boolean; id: string; job: string; intent: string;
}, expectedId: string) {
  if (receipt.accepted !== true || !expectedId || receipt.id !== expectedId) return;
  if (receipt.intent === 'apply' && receipt.job === 'dh') {
    sendRecruitEvent('dh_application_complete');
  } else if (receipt.intent === 'apply' && receipt.job === 'assistant') {
    sendRecruitEvent('assistant_application_complete');
  } else if (receipt.intent === 'visit') {
    sendRecruitEvent('recruit_visit_complete');
  }
}

function sendRecruitEvent(event: 'recruit_line_click' | 'dh_application_complete' |
  'assistant_application_complete' | 'recruit_visit_complete') {
  try {
    const w = getAnalyticsWindow();
    if (!w?.gtag || !w.fDentalPageInfo || w.location.origin !== 'https://fshika.com' ||
        !['/recruit', '/recruit/dental-hygienist'].includes(w.location.pathname)) return;
    const prefs = JSON.parse(w.localStorage.getItem('fshika-cookie-consent') || 'null');
    if (prefs?.analytics === false || w.sessionStorage.getItem('fshika.ga4.v1') === 'no' ||
        (w.navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return;
    const page = w.fDentalPageInfo(w.location.href);
    if (!page || page.page_path !== w.location.pathname) return;
    w.gtag('event', event, { ...page, send_to: GA_MEASUREMENT_ID });
  } catch {
    // Analytics failures must not interrupt the native link.
  }
}
