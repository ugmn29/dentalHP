import { strict as assert } from 'node:assert';
import { test, afterEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { trackRecruitLineClick, trackRecruitReceipt } from '../lib/analytics.ts';

afterEach(() => { delete globalThis.window; });

function setup(path = '/recruit', search = '', origin = 'https://fshika.com') {
  const events = [];
  const w = globalThis.window = {
    location: new URL(origin + path + search), navigator: {},
    localStorage: {getItem: () => null}, sessionStorage: {getItem: () => null},
    hubdentAttribution: {analyticsReady: () => true},
  };
  const code = readFileSync(new URL('../components/AnalyticsScripts.tsx', import.meta.url), 'utf8');
  const init = code.split('id="ga4-config"')[1].split('{`')[1].split('`}')[0];
  runInNewContext(init, {
    window: w, URL,
    document: {referrer:'', createElement:()=>({}), head:{appendChild() {}}},
  });
  if (w.gtag) w.gtag = (...args) => events.push(args);
  return {w, events};
}

test('two presses count twice without sending contact details or click IDs', () => {
  const {events} = setup('/recruit','?utm_source=google&utm_medium=cpc&utm_campaign=toyosu_dh_202701&utm_term=private&gclid=private&name=private#private');
  trackRecruitLineClick();
  trackRecruitLineClick();
  assert.deepEqual(events.map(e => e[1]), ['recruit_line_click','recruit_line_click']);
  assert.equal(events[0][2].page_location,'https://fshika.com/recruit?utm_source=google&utm_medium=cpc&utm_campaign=toyosu_dh_202701');
  assert.ok(!JSON.stringify(events).includes('private'));
});

test('campaign values are never arbitrary or ambiguous', () => {
  for (const tag of ['untrusted','toyosu_dh_202701&utm_campaign=untrusted']) {
    const {events} = setup('/recruit','?utm_source=google&utm_medium=cpc&utm_campaign='+tag);
    trackRecruitLineClick();
    assert.equal(events[0][2].page_location,'https://fshika.com/recruit?utm_source=google&utm_medium=cpc');
  }
});

test('no tracking on treatment pages, privacy page, preview or SSR', () => {
  trackRecruitLineClick();
  const preview=setup('/recruit','','https://preview.invalid');
  trackRecruitLineClick();
  assert.deepEqual(preview.events,[]);
  for (const path of ['/','/recruit/privacy']) {
    const {events}=setup(path);
    trackRecruitLineClick();
    assert.deepEqual(events,[]);
  }
});

test('respect analytics opt-out or unavailable storage without interrupting application', () => {
  for (const change of [
    w=>w.navigator.globalPrivacyControl=true,
    w=>w.localStorage.getItem=()=>'{"analytics":false}',
    w=>w.sessionStorage.getItem=()=>'no',
    w=>w.localStorage.getItem=()=>{ throw Error('storage blocked'); },
    w=>w.gtag=()=>{throw Error('disabled');},
    w=>delete w.gtag,
  ]) {
    const {w,events}=setup();
    change(w);
    trackRecruitLineClick();
    trackRecruitLineClick();
    assert.deepEqual(events,[]);
  }
});

test('only a confirmed hygienist application counts towards the DH goal', () => {
  const {w, events} = setup('/recruit');
  const receipt = { id:'test', accepted:true, intent:'apply', job:'dh' };
  trackRecruitReceipt({...receipt, accepted:false},'test');
  trackRecruitReceipt(receipt, 'another');
  trackRecruitReceipt({...receipt, job:'unknown'},'test');
  assert.equal(events.length,0);
  trackRecruitReceipt({...receipt,intent:'visit'}, 'test');
  trackRecruitReceipt({...receipt,job:'assistant'}, 'test');
  trackRecruitReceipt(receipt, 'test');
  assert.deepEqual(events.map(e=>e[1]),['recruit_visit_complete','assistant_application_complete','dh_application_complete']);
  assert.ok(!JSON.stringify(events).includes('test'));
  w.navigator.globalPrivacyControl = true;
  trackRecruitReceipt(receipt,'test');
  assert.equal(events.length,3);
});

test('the hygienist form measures only confirmed applications separately from visits and LINE', () => {
  const path = '/recruit/dental-hygienist';
  const {events} = setup(path, '?name=private&email=private#entry');
  const receipt = {accepted:true, id:'test', job:'dh', intent:'apply'};
  trackRecruitLineClick();
  trackRecruitReceipt({...receipt, accepted:false}, 'test');
  trackRecruitReceipt(receipt, 'different');
  trackRecruitReceipt({...receipt, intent:'visit'}, 'test');
  trackRecruitReceipt(receipt, 'test');
  assert.deepEqual(events.map(e => e[1]), ['recruit_line_click', 'recruit_visit_complete', 'dh_application_complete']);
  assert.ok(events.every(e => e[2].page_location === 'https://fshika.com' + path));
  for (const other of [setup(path, '', 'https://preview.invalid'), setup('/recruit/guide')]) {
    globalThis.window = other.w;
    trackRecruitReceipt(receipt, 'test');
    trackRecruitLineClick();
    assert.equal(other.events.length, 0);
  }
});
