/* First-party booking attribution. Loaded before analytics; click IDs default to off. */
(function () {
  'use strict';
  var script = document.currentScript;
  var allowClicks = !!script && script.dataset.clickIds === 'check' &&
    window.location.origin === 'https://fshika.com';
  var endpoint = 'https://hubdent.net/api/tracking/booking-entry';
  var approved = null;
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

  function hasId(values) {
    return clickKeys.some(function (key) { return !!values[key]; });
  }

  function withoutIds(values) {
    var clean = {};
    utmKeys.forEach(function (key) { if (values[key]) clean[key] = values[key]; });
    return clean;
  }

  // The ID is never written to the DOM or kept in storage pending a decision.
  // The endpoint only returns a boolean. Do not send the referrer or credentials.
  function checkReady() {
    var current = record;
    approved = null;
    persist();
    if (!hasId(current.values)) return;
    function decide(ok) {
      if (record !== current) return;
      if (ok && isFresh(current)) approved = current;
      else current.values = withoutIds(current.values);
      persist();
    }
    try {
      window.fetch(endpoint + '?mode=f-dental-capability', {
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
        redirect: 'error', signal: AbortSignal.timeout(2500)
      }).then(function (response) {
        return response.ok ? response.json() : null;
      }).then(function (data) { decide(!!data && data.ready === true); })
        .catch(function () { decide(false); });
    } catch { decide(false); }
  }

  function persist() {
    try {
      var safe = approved === record ? record.values : withoutIds(record.values);
      if (Object.keys(safe).length) window.sessionStorage.setItem(storageKey, JSON.stringify({ values: safe, capturedAt: record.capturedAt }));
      else window.sessionStorage.removeItem(storageKey);
    } catch { /* Booking still works when storage is blocked. */ }
  }

  try {
    window.sessionStorage.removeItem('f_dental_attribution_v1');
    var stored = JSON.parse(window.sessionStorage.getItem(storageKey) || 'null');
    if (isFresh(stored)) record = { values: sanitize(stored.values), capturedAt: stored.capturedAt };
    // The old format has no timestamp. Do not revive attribution of unknown age.
  } catch { /* Keep this page's attribution in memory. */ }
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
      checkReady();
    } else if (!lastHref) {
      checkReady();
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
      if (utmKeys.includes(key) && record.values[key]) url.searchParams.set(key, record.values[key]);
    });
    return url.toString();
  }

  // Leave the real href intact (including modifier keys and the browser menu).
  // Use a native form to preserve navigation semantics without exposing an ID
  // in element attributes, outbound-click tracking or either redirect URL.
  function submit(href, newTab) {
    if (!isBookingUrl(href)) return false;
    refresh();
    if (approved !== record || !hasId(record.values) || !isFresh(record)) return false;
    var url = new URL(href);
    if (url.hash || Array.from(url.searchParams.keys()).some(function (key) {
      return key !== 'clinic_id' && !utmKeys.includes(key);
    })) return false;
    var form;
    try {
      if (typeof window.FormDataEvent !== 'function') return false;
      form = document.createElement('form');
      form.hidden = true;
      form.method = 'post';
      form.action = endpoint;
      form.target = newTab ? '_blank' : '_self';
      form.rel = 'noopener';
      var values = record.values;
      form.addEventListener('formdata', function (event) {
        event.formData.set('clinic_id', clinic);
        allKeys.forEach(function (key) {
          if (values[key]) event.formData.set(key, values[key]);
        });
      }, { once: true });
      document.body.appendChild(form);
      form.submit();
      return true;
    } catch { return false; }
    finally { if (form) form.remove(); }
  }

  refresh();
  window.hubdentAttribution = {
    refresh: refresh,
    decorate: decorate,
    isBookingUrl: isBookingUrl,
    analyticsUrl: analyticsUrl,
    analyticsReady: function () { return analyticsUrl(window.location.href) === window.location.href; },
    submit: submit
  };
})();
