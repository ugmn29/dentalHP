// The first-party runtime executes before hydration/analytics and owns capture,
// expiry and URL cleanup. React only decorates the links it renders.
export const CLICK_IDS_ENABLED = process.env.NEXT_PUBLIC_HUBDENT_CLICK_IDS_ENABLED === 'true';

declare global {
  interface Window {
    hubdentAttribution?: {
      refresh: () => void;
      decorate: (href: string) => string;
      isBookingUrl: (href: string) => boolean;
      analyticsUrl: (href: string) => string;
      analyticsReady: () => boolean;
      clickIdsEnabled: boolean;
    };
  }
}

export function analyticsUrl(href: string): string {
  if (typeof window === 'undefined') return '';
  return window.hubdentAttribution?.analyticsUrl(href) ?? '';
}

export function isHubDentReservationUrl(href: string): boolean {
  return typeof window !== 'undefined' && !!window.hubdentAttribution?.isBookingUrl(href);
}

export function decorateHubDentReservationUrl(href: string): string {
  return typeof window === 'undefined' ? href : window.hubdentAttribution?.decorate(href) ?? href;
}
