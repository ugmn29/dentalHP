'use client';

import { Suspense, useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackContactClick, trackPageView } from '@/lib/analytics';
import {
  analyticsUrl,
  decorateHubDentReservationUrl,
  isHubDentReservationUrl,
} from '@/lib/reservation-attribution';

function decorateReservationAnchors() {
  window.hubdentAttribution?.refresh();
  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((anchor) => {
    const href = anchor.href;
    if (!isHubDentReservationUrl(href)) {
      return;
    }

    const decoratedHref = decorateHubDentReservationUrl(href);
    if (decoratedHref !== href) {
      anchor.href = decoratedHref;
    }
    anchor.relList.add('noreferrer', 'noopener');
  });
}

function normalizeLabel(anchor: HTMLAnchorElement) {
  const ariaLabel = anchor.getAttribute('aria-label');
  const visibleText = anchor.textContent?.replace(/\s+/g, ' ').trim();

  return (ariaLabel || visibleText || analyticsUrl(anchor.href)).slice(0, 120);
}

function inferCtaLocation(anchor: HTMLAnchorElement) {
  const explicitLocation = anchor.dataset.analyticsLocation;

  if (explicitLocation) {
    return explicitLocation;
  }

  const section = anchor.closest<HTMLElement>('[data-analytics-section], section, header, footer, nav');
  const sectionLabel =
    section?.dataset.analyticsSection ||
    section?.getAttribute('aria-label') ||
    section?.tagName.toLowerCase();

  return sectionLabel || 'unknown';
}

function ContactClickTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.type === 'auxclick' && event.button !== 1) return;
      if (!(event.target instanceof Element)) {
        return;
      }

      const anchor = event.target.closest<HTMLAnchorElement>('a[href]');

      if (!anchor) {
        return;
      }

      const rawHref = anchor.getAttribute('href') || '';
      let resolvedHref = anchor.href || rawHref;
      const isPhone = rawHref.startsWith('tel:') || resolvedHref.startsWith('tel:');
      const isWebReservation = isHubDentReservationUrl(resolvedHref);

      if (!isPhone && !isWebReservation) {
        return;
      }

      if (isWebReservation) {
        const decoratedHref = decorateHubDentReservationUrl(resolvedHref);

        if (decoratedHref !== resolvedHref) {
          anchor.href = decoratedHref;
          resolvedHref = decoratedHref;
        }
        anchor.relList.add('noreferrer', 'noopener');
      }

      if (isWebReservation && !event.defaultPrevented && event.cancelable &&
          !event.shiftKey && !event.altKey && !anchor.hasAttribute('download')) {
        const newTab = anchor.target === '_blank' || event.ctrlKey || event.metaKey || event.button === 1;
        if (window.hubdentAttribution?.submit(resolvedHref, newTab)) event.preventDefault();
      }

      trackContactClick({
        method: isWebReservation ? 'web_reservation' : 'phone',
        linkUrl: resolvedHref,
        ctaText: normalizeLabel(anchor),
        ctaLocation: inferCtaLocation(anchor),
      });
    };

    document.addEventListener('click', handleClick, true);
    document.addEventListener('auxclick', handleClick, true);
    document.addEventListener('contextmenu', decorateReservationAnchors, true);

    return () => {
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('auxclick', handleClick, true);
      document.removeEventListener('contextmenu', decorateReservationAnchors, true);
    };
  }, []);

  return null;
}

function ReservationAttributionTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    decorateReservationAnchors();

    const observer = new MutationObserver(() => {
      decorateReservationAnchors();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['href'],
    });

    return () => observer.disconnect();
  }, [pathname, searchParams]);

  return null;
}

function RouteChangeTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const search = searchParams.toString();
    const path = search ? `${pathname}?${search}` : pathname;

    trackPageView(path);
  }, [pathname, searchParams]);

  return null;
}

export function AnalyticsTracker() {
  return (
    <>
      <ContactClickTracker />
      <Suspense fallback={null}>
        <ReservationAttributionTracker />
        <RouteChangeTracker />
      </Suspense>
    </>
  );
}
