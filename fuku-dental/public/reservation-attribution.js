/* First-party booking attribution. Loaded before analytics; click IDs default to off. */
(function () {
  'use strict';
  var script = document.currentScript;
  var allowClicks = !!script && script.dataset.clickIds === 'enabled';
  var storageKey = 'f_dental_attribution_v2';
  var ttl = 24 * 60 * 60 * 1000;
  var clinic = '441da3dc-7bda-4bef-95d5-58d00638a0bf';
  var utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var clickKeys = ['gclid', 'wbraid', 'gbraid'];
  var allKeys = utmKeys.concat(clickKeys);
  var record = { values: {}, capturedAt: 0 };
  var lastHref = '';

  function sanitize(input) {
    var result = {};
    if (!input || typeof input !== 'object' || Array.isArray(input)) return result;
    utmKeys.forEach(function (key) {
      var value = input[key];
      if (typeof value === 'string' && value.length <= 200 && !/[\x00-\x1f\x7f]/.test(value) && value.trim()) {
        result[key] = value.trim();
      }
    });
    if (allowClicks) clickKeys.forEach(function (key) {
      var value = input[key];
      if (typeof value === 'string' && /^[A-Za-z0-9_-]{1,1024}$/.test(value)) result[key] = value;
    });
    return result;
  }

  function isFresh(value) {
    return value && typeof value.capturedAt === 'number' &&
      Number.isFinite(value.capturedAt) && value.capturedAt <= Date.now() &&
      Date.now() - value.capturedAt < ttl;
  }

  function persist() {
    try {
      if (Object.keys(record.values).length) window.sessionStorage.setItem(storageKey, JSON.stringify(record));
      else window.sessionStorage.removeItem(storageKey);
    } catch { /* Booking still works when storage is blocked. */ }
  }

  try {
    window.sessionStorage.removeItem('f_dental_attribution_v1');
    var stored = JSON.parse(window.sessionStorage.getItem(storageKey) || 'null');
    if (isFresh(stored)) record = { values: sanitize(stored.values), capturedAt: stored.capturedAt };
    // The old format has no timestamp. Do not revive attribution of unknown age.
  } catch { /* Keep this page's attribution in memory. */ }
  persist();

  function analyticsUrl(href) {
    try {
      var url = new URL(href, window.location.origin);
      clickKeys.concat(['fbclid']).forEach(function (key) {
        if (url.searchParams.has(key)) url.searchParams.delete(key);
      });
      return url.toString();
    } catch { return ''; }
  }

  function refresh() {
    if (!isFresh(record)) {
      record = { values: {}, capturedAt: 0 };
      persist();
    }
    if (window.location.href === lastHref) return;
    var url = new URL(window.location.href);
    var incoming = {};
    var explicitArrival = false;
    var hasClick = clickKeys.some(function (key) { return url.searchParams.has(key); });
    allKeys.forEach(function (key) {
      if (url.searchParams.has(key)) explicitArrival = true;
      // Duplicate parameters are ambiguous; never choose one arbitrarily.
      if (url.searchParams.getAll(key).length === 1) incoming[key] = url.searchParams.get(key);
    });
    // A reload of the cleaned landing URL is still the same arrival. Keep the
    // marker in history state, not the URL, and preserve Next's existing state.
    var marker = window.history.state && window.history.state.hubdentArrival;
    var sameArrival = !hasClick && marker && marker.href === url.href &&
      marker.capturedAt === record.capturedAt && isFresh(record);
    if (explicitArrival && !sameArrival) {
      // Replace the whole arrival. Never combine an old click ID with a new campaign.
      record = { values: sanitize(incoming), capturedAt: Date.now() };
      persist();
    }
    var clean = analyticsUrl(url.href);
    if (clean !== url.href || explicitArrival) {
      try {
        var state = Object.assign({}, window.history.state, {
          hubdentArrival: { href: clean, capturedAt: record.capturedAt }
        });
        window.history.replaceState(state, '', clean);
      } catch { /* Do not block booking. */ }
    }
    lastHref = window.location.href;
  }

  function isBookingUrl(href) {
    try {
      var url = new URL(href);
      return url.origin === 'https://hubdent.net' && !url.username && !url.password &&
        url.pathname.replace(/\/+$/, '') === '/web-booking' &&
        url.searchParams.getAll('clinic_id').length === 1 && url.searchParams.get('clinic_id') === clinic;
    } catch { return false; }
  }

  function decorate(href) {
    if (!isBookingUrl(href)) return href;
    refresh();
    var url = new URL(href);
    allKeys.forEach(function (key) {
      url.searchParams.delete(key);
      if (record.values[key]) url.searchParams.set(key, record.values[key]);
    });
    return url.toString();
  }

  refresh();
  window.hubdentAttribution = {
    refresh: refresh,
    decorate: decorate,
    isBookingUrl: isBookingUrl,
    analyticsUrl: analyticsUrl,
    analyticsReady: function () { return analyticsUrl(window.location.href) === window.location.href; },
    clickIdsEnabled: allowClicks
  };
})();
