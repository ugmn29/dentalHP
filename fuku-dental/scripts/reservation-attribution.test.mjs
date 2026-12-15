import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';

const code = readFileSync(new URL('../public/reservation-attribution.js', import.meta.url), 'utf8');
const bookingUrl = 'https://hubdent.net/web-booking?clinic_id=441da3dc-7bda-4bef-95d5-58d00638a0bf';
const key = 'f_dental_attribution_v2';
const day = 86400000;

function browser({ href = 'https://fshika.com/', enabled = false, storage = new Map(), blocked = false,
  ready = true, state = { nextState: 'preserve' }, now = 100000000, historyBlocked = false } = {}) {
  let clock = now;
  const posts = [];
  const checks = [];
  const window = {
    FormDataEvent: function () {},
    fetch(url, opts) {
      checks.push({url, opts});
      return Promise.resolve({ok:true, json:async () => ({ready})});
    },
    location: new URL(href),
    history: {
      state,
      replaceState(value, _title, url) {
        if (historyBlocked) throw new Error('History blocked');
        this.state = value;
        window.location = new URL(url);
      },
    },
    sessionStorage: {
      getItem(k) { if (blocked) throw new Error('Storage blocked'); return storage.get(k) ?? null; },
      setItem(k, v) { if (blocked) throw new Error('Storage blocked'); storage.set(k, v); },
      removeItem(k) { if (blocked) throw new Error('Storage blocked'); storage.delete(k); },
    },
  };
  runInNewContext(code, {
    window,
    AbortSignal,
    document: {
      currentScript: { dataset: { clickIds: enabled ? 'check' : 'disabled' } },
      body: { appendChild() {} },
      createElement(type) {
        assert.equal(type, 'form');
        return {
          remove() {},
          addEventListener(name, fn) { assert.equal(name, 'formdata'); this.capture = fn; },
          submit() {
            const formData = new Map();
            this.capture({formData});
            posts.push({data: Object.fromEntries(formData), action: this.action, target: this.target, method: this.method});
          },
        };
      },
    },
    URL, Date: { now: () => clock },
  });
  return { window, storage, posts, checks, api: window.hubdentAttribution,
    advance(ms) { clock += ms; },
    navigate(url) { window.location = new URL(url, window.location.origin); window.history.state = null; window.hubdentAttribution.refresh(); },
  };
}
const settle = () => new Promise(resolve => setImmediate(resolve));
async function posted(b, href = bookingUrl) {
  await settle();
  return b.api.submit(href, true) ? b.posts.at(-1).data : {};
}
const decorated = (b, href = bookingUrl) => new URL(b.api.decorate(href));

test('default mode forwards all five UTMs, drops IDs, preserves clinic and booking options', () => {
  const b = browser({ href: 'https://fshika.com/?utm_source=google&utm_medium=cpc&utm_campaign=test&utm_content=button&utm_term=keyword&gclid=TestOnly&fbclid=DropMe#section' });
  const url = decorated(b, bookingUrl + '&step=first&gclid=old#book');
  for (const name of ['source', 'medium', 'campaign', 'content', 'term']) assert.ok(url.searchParams.get('utm_' + name));
  assert.equal(url.searchParams.has('gclid'), false);
  assert.equal(url.searchParams.get('step'), 'first');
  assert.equal(url.hash, '#book');
  assert.equal(b.window.location.hash, '#section');
  assert.equal(b.window.location.searchParams.has('gclid'), false);
  assert.equal(b.window.location.searchParams.has('fbclid'), false);
  assert.equal(b.window.history.state.nextState, 'preserve');
  assert.equal(b.storage.get(key).includes('TestOnly'), false);
});

for (const click of ['gclid', 'wbraid', 'gbraid']) test(`enabled mode preserves case-sensitive ${click} across navigation`, async () => {
  const b = browser({ enabled: true, href: `https://fshika.com/?${click}=AbC_123-test&utm_source=google` });
  assert.equal(decorated(b).searchParams.has(click), false);
  assert.equal((await posted(b))[click], 'AbC_123-test');
  assert.equal(b.window.location.searchParams.has(click), false);
  b.navigate('/access');
  assert.equal(decorated(b).searchParams.has(click), false);
  assert.equal((await posted(b))[click], 'AbC_123-test');
});

test('reload of cleaned landing URL keeps the same ID and does not extend its expiry', async () => {
  const first = browser({ enabled: true, href: 'https://fshika.com/?utm_source=google&gclid=TestOnly' });
  await settle();
  const again = browser({ enabled: true, href: first.window.location.href, state: first.window.history.state,
    storage: first.storage, now: 100000000 + day - 1 });
  assert.equal((await posted(again)).gclid, 'TestOnly');
  again.advance(1);
  assert.equal(again.api.submit(bookingUrl, false), false);
  assert.equal(decorated(again).searchParams.has('gclid'), false);
  assert.equal(again.storage.has(key), false);
});

test('new UTM-only arrival, including the same campaign, never reuses an older click ID', async () => {
  const first = browser({ enabled: true, href: 'https://fshika.com/?utm_source=google&gclid=FirstClick' });
  await settle();
  const second = browser({ enabled: true, href: 'https://fshika.com/?utm_source=google', storage: first.storage });
  assert.equal(decorated(second).searchParams.has('gclid'), false);
  assert.deepEqual(await posted(second), {});
  second.navigate('/?utm_source=meta&utm_medium=paid_social');
  assert.equal(decorated(second).searchParams.get('utm_source'), 'meta');
  assert.equal(decorated(second).searchParams.has('gclid'), false);
});

test('new click-only arrival does not inherit campaign values or other click IDs', async () => {
  const b = browser({ enabled: true, href: 'https://fshika.com/?utm_source=google&gclid=First' });
  b.navigate('/?wbraid=Second');
  const url = decorated(b);
  assert.deepEqual(await posted(b), {clinic_id:new URL(bookingUrl).searchParams.get('clinic_id'), wbraid:'Second'});
  assert.equal(url.searchParams.has('gclid'), false);
  assert.equal(url.searchParams.has('utm_source'), false);
});

test('rejects invalid, oversized and duplicate values rather than truncating IDs', () => {
  const q = new URLSearchParams({ gclid: 'x'.repeat(1025), wbraid: 'bad value', utm_campaign: 'x'.repeat(201), utm_term: 'bad\nvalue' });
  q.append('gbraid', 'one'); q.append('gbraid', 'two');
  const b = browser({ enabled: true, href: 'https://fshika.com/?' + q });
  assert.equal(decorated(b).href, bookingUrl);
  assert.equal(b.storage.has(key), false);
});

test('does not touch other clinics, origins, paths, credentials or ambiguous clinic IDs', () => {
  const b = browser({ enabled: true, href: 'https://fshika.com/?gclid=TestOnly' });
  for (const url of [bookingUrl.replace('https:', 'http:'), bookingUrl.replace('hubdent.net', 'hubdent.net.example.com'),
    bookingUrl.replace('web-booking', 'other'), bookingUrl.replace('441da3dc-7bda-4bef-95d5-58d00638a0bf', 'other'),
    bookingUrl + '&clinic_id=other', bookingUrl.replace('https://', 'https://user:pass@'), 'https://hubdent.net/web-booking']) {
    assert.equal(b.api.isBookingUrl(url), false);
    assert.equal(b.api.decorate(url), url);
  }
});

test('turning the feature off purges persisted click IDs but retains valid UTMs', async () => {
  const first = browser({ enabled: true, href: 'https://fshika.com/?utm_source=google&gclid=TestOnly' });
  await settle();
  const off = browser({ storage: first.storage });
  assert.equal(decorated(off).searchParams.get('utm_source'), 'google');
  assert.equal(off.storage.get(key).includes('TestOnly'), false);
});

test('blocked storage still permits booking and same-document forwarding', async () => {
  const b = browser({ enabled: true, blocked: true, href: 'https://fshika.com/?gclid=TestOnly' });
  b.navigate('/access');
  assert.equal((await posted(b)).gclid, 'TestOnly');
  b.advance(day);
  assert.equal(decorated(b).searchParams.has('gclid'), false);
});

test('expired, future-dated, malformed and legacy storage cannot revive click IDs', () => {
  for (const value of ['{bad', JSON.stringify({ values: { gclid: 'Old' }, capturedAt: 0 }),
    JSON.stringify({ values: { gclid: 'Future' }, capturedAt: 200000000 })]) {
    const storage = new Map([[key, value], ['f_dental_attribution_v1', JSON.stringify({ gclid: 'Legacy' })]]);
    const b = browser({ enabled: true, storage });
    assert.equal(decorated(b).href, bookingUrl);
    assert.equal(storage.size, 0);
  }
});

test('analytics URLs redact all click IDs while preserving other query parameters and hashes', () => {
  const b = browser();
  const value = b.api.analyticsUrl(bookingUrl + '&gclid=A&gclid=B&wbraid=C&gbraid=D&fbclid=E&utm_source=google#book');
  assert.equal(value, bookingUrl + '&utm_source=google#book');
  assert.equal(b.api.analyticsUrl('/access?gclid=A'), 'https://fshika.com/access');
  assert.equal(b.api.analyticsUrl('tel:0362042876'), 'tel:0362042876');
});

test('history failure disables analytics initialization without preventing reservation navigation', async () => {
  const b = browser({ enabled: true, historyBlocked: true, href: 'https://fshika.com/?gclid=TestOnly' });
  assert.equal(b.api.analyticsReady(), false);
  assert.equal((await posted(b)).gclid, 'TestOnly');
});

test('real GA initialization and contact/page events exclude click IDs', async () => {
  const ts = await import('typescript');
  const b = browser({ enabled: true, href: 'https://fshika.com/?utm_source=google&gclid=PrivateClick_A&utm_term=PrivateClick_D&email=PrivateClick_E' });
  const document = {
    referrer: 'https://fshika.com/access?wbraid=PrivateClick_B',
    createElement: () => ({}),
    head: { appendChild() {} },
  };
  const source = readFileSync(new URL('../components/AnalyticsScripts.tsx', import.meta.url), 'utf8');
  const gaScript = source.split('<Script id="ga4-config"')[1].split('{`')[1].split('`}')[0]
    .replaceAll('${GA_MEASUREMENT_ID}', 'G-Z0SLHGM3JF');
  runInNewContext(gaScript, { window: b.window, document, URL });
  assert.equal(typeof b.window.gtag, 'function');
  const exports = {};
  const analytics = readFileSync(new URL('../lib/analytics.ts', import.meta.url), 'utf8');
  const js = ts.default.transpileModule(analytics, { compilerOptions: { module: ts.default.ModuleKind.CommonJS } }).outputText;
  runInNewContext(js, { exports, require: () => ({ analyticsUrl: b.api.analyticsUrl }), window: b.window, document, URL });
  exports.trackContactClick({ method: 'web_reservation',
    ctaText: 'ネット予約', ctaLocation: 'hero' });
  exports.trackPageView('/access?gbraid=PrivateClick_C&utm_source=google');
  const events = JSON.stringify(b.window.dataLayer);
  assert.equal(events.includes('PrivateClick'), false);
  const sent = b.window.dataLayer.filter(item => item[0] === 'event');
  assert.deepEqual(Array.from(sent, item => item[1]), ['page_view', 'web_reservation_click', 'page_view']);
  for (const item of sent) assert.equal(item[2].send_to, 'G-Z0SLHGM3JF');
  assert.equal(sent[1][2].link_url, 'https://hubdent.net/web-booking');
  assert.equal(events.includes('clinic_id'), false);
  assert.equal(b.window.dataLayer[0][2].analytics_storage, 'granted');
  assert.deepEqual(Array.from(b.window.dataLayer[0][2].region), ['JP']);
  assert.equal(b.window.dataLayer[1][2].analytics_storage, 'denied');
  for (const call of b.window.dataLayer.slice(0, 2)) {
    for (const k of ['ad_storage', 'ad_personalization', 'ad_user_data']) assert.equal(call[2][k], 'denied');
  }
  const config = b.window.dataLayer.find(item => item[0] === 'config')[2];
  assert.equal(config.cookie_expires, 0);
  assert.equal(config.cookie_domain, 'none');
  assert.equal(config.send_page_view, false);
  assert.equal(config.page_referrer, 'https://fshika.com/');
  for (const flag of ['previous', 'gpc', 'blocked', 'preview', 'admin']) {
    const other = browser({blocked: flag === 'blocked', href: flag === 'preview' ? 'https://preview.pages.dev/' :
      flag === 'admin' ? 'https://fshika.com/admin' : 'https://fshika.com/'});
    if (flag === 'previous') other.window.localStorage = {getItem: () => JSON.stringify({version: 1, analytics: false})};
    if (flag === 'gpc') other.window.navigator = {globalPrivacyControl: true};
    runInNewContext(gaScript, {window: other.window, document, URL});
    if (['preview','admin'].includes(flag)) assert.equal(other.window.gtag, undefined);
    else assert.equal(JSON.stringify(other.window.dataLayer).includes('granted'), false);
  }
  assert.equal(events.includes('utm_source=google'), true);
});

test('pending or denied readiness never persists or forwards a click, with UTMs intact', async () => {
  const b = browser({enabled:true, ready:false, href:'https://fshika.com/?gclid=TestOnly&utm_source=google'});
  assert.equal(b.storage.get(key).includes('TestOnly'), false);
  assert.equal(b.api.submit(bookingUrl, false), false);
  assert.deepEqual(await posted(b), {});
  assert.equal(b.storage.get(key).includes('TestOnly'), false);
  assert.equal(decorated(b).searchParams.get('utm_source'), 'google');
  assert.equal(b.checks.length, 1);
  assert.equal(b.checks[0].opts.credentials, 'omit');
  assert.equal(b.checks[0].opts.referrerPolicy, 'no-referrer');
  assert.equal(JSON.stringify(b.checks).includes('TestOnly'), false);
});

test('only the exact clinic can receive a POST, never previews, unrelated links or custom booking options', async () => {
  const preview = browser({enabled:true, href:'https://example.org/?gclid=TestOnly'});
  assert.deepEqual(await posted(preview), {});
  assert.equal(preview.checks.length, 0);
  const b = browser({enabled:true, href:'https://fshika.com/?gclid=TestOnly'});
  for (const link of [bookingUrl + '&token=reserved', bookingUrl.replace('hubdent.net','example.org'),
      bookingUrl.replace('441da3dc','00112233'), bookingUrl + '&clinic_id=other']) {
    assert.deepEqual(await posted(b, link), {});
  }
  assert.equal(b.api.submit(bookingUrl, false), true);
  assert.equal(b.posts[0].action, 'https://hubdent.net/api/tracking/booking-entry');
  assert.equal(b.posts[0].method, 'post');
  assert.equal(b.posts[0].target, '_self');
  assert.equal(b.posts.length, 1);
});

test('a stale positive reply cannot authorize the next UTM-only arrival', async () => {
  const b = browser({enabled:true, href:'https://fshika.com/?gclid=First'});
  b.navigate('/?utm_source=meta');
  assert.deepEqual(await posted(b), {});
  assert.equal(b.storage.get(key).includes('First'), false);
});
