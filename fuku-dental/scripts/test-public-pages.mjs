// Run after npm run build with node --experimental-strip-types scripts/test-public-pages.mjs.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { clinic, openingHoursSpecification } from '../data/clinic.ts';
import { treatmentGuides } from '../data/treatment-guides.ts';
import { WEB_RESERVATION_URL } from '../lib/reservation.ts';

const output = resolve('out');
const read = file => readFileSync(resolve(output, file), 'utf8');
const sitePath = url => decodeURIComponent(new URL(url, clinic.url).pathname).replace(/\/$/, '') || '/';
const locations = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => sitePath(match[1]));
const publicPages = new Set(locations);
assert.equal(publicPages.size, locations.length, 'duplicate sitemap entries');
assert(!publicPages.has('/orthodontics/cost') && !publicPages.has('/implant/gallery'));
assert(read('robots.txt').includes('Sitemap: ' + clinic.url + '/sitemap.xml'));
for (const [, url] of read('llms.txt').matchAll(/\]\(([^)]+)\)/g)) {
  assert(url.startsWith(clinic.url + '/') && publicPages.has(sitePath(url)), url);
}

const ids = new Map();
const links = [];
const checked = new Set();
for (const path of publicPages) {
  const html = read(path === '/' ? 'index.html' : path.slice(1) + '.html');
  assert.doesNotMatch(html, /分割払い|デンタルローン|頭金なし|月々13,750/, path);
  assert(!html.includes('配置先: /public/images/'), path + ' contains an editor placeholder');
  assert.doesNotMatch(html, /<p\b[^>]*>(?:(?!<\/p>).)*?<div\b/s, path + ' invalid paragraph');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert(canonical?.startsWith(clinic.url) && sitePath(canonical) === path, path);
  assert(html.includes('href="' + WEB_RESERVATION_URL + '"'), 'WEB予約 ' + path);
  assert(html.includes('href="tel:' + clinic.phone + '"'), '電話 ' + path);
  ids.set(path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])));
  for (const [, href] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const target = new URL(href, clinic.url + path);
    if (target.origin === clinic.url) links.push([path, sitePath(target), decodeURIComponent(target.hash.slice(1))]);
  }
  for (const [, src] of html.matchAll(/<img\s[^>]*?src="(\/images\/[^"]+)"/g)) {
    assert(existsSync(resolve(output, sitePath(src).slice(1))), path + ' ' + src);
  }
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .flatMap(([, json]) => { const obj = JSON.parse(json); return obj['@graph'] ?? obj; });
  const schema = type => schemas.find(item => item['@type'] === type);
  const dentist = schema('Dentist');
  assert.equal(dentist?.name, clinic.name, path);
  assert.deepEqual(dentist.openingHoursSpecification, openingHoursSpecification, path);
  assert.deepEqual(dentist.openingHoursSpecification.map(x => [x.opens, x.closes]),
    [['10:00','13:00'], ['14:00','19:00'], ['09:00','12:00'], ['13:00','17:00']], path);

  const main = html.replace(/<script\b[^>]*>.*?<\/script>/gs, '').replace(/<[^>]*>/g, '');
  if (treatmentGuides[path]) {
    checked.add(path);
    const guide = treatmentGuides[path];
    const page = schema('MedicalWebPage');
    assert.equal(page?.url, clinic.url + path, path);
    assert(main.includes(guide.question) && main.includes(page.description), path);
    assert(page.citation.length && page.citation.every(url => html.includes('href="' + url + '"')), path);
    assert(publicPages.has(guide.related) && guide.related !== path, path);
  }
  if (['/cavity/cost', '/cavity/treatment-methods', '/price'].includes(path)) {
    for (const amount of ['¥77,000', '¥132,000', '¥143,000', '¥220,000']) assert(main.includes(amount), path + ' ' + amount);
  }
  if (path === '/kidsortho') {
    assert(main.includes('このトレーニングを行わないと必ず後戻りしてしまいます'));
    assert(main.includes('治療途中での追加費用は一切なし'));
    assert.equal(schema('FAQPage').mainEntity.length, 6);
  }
  if (schema('FAQPage')) {
    for (const { name, acceptedAnswer } of schema('FAQPage').mainEntity) {
      assert(main.includes(name) && main.includes(acceptedAnswer.text), path + ' ' + name);
    }
  }
  if (['/kidsortho', '/kidsortho/cost', '/kidsortho/appliances/functional-mouthpiece', '/price'].includes(path)) {
    for (const word of ['トータルフィー','132,000円','495,000円','363,000円']) assert(main.includes(word), path + ' ' + word);
  }
  if (['/implant','/implant/cost','/implant/qa','/price'].includes(path)) {
    for (const word of ['10年保証','33,000','書面で個別']) assert(main.includes(word), path + ' ' + word);
  }
}
assert.deepEqual(checked, new Set(Object.keys(treatmentGuides)));
for (const [from, to, id] of links) {
  assert(publicPages.has(to) || existsSync(resolve(output, to.slice(1) + '.html')), from + ' → ' + to);
  if (id) assert(ids.get(to)?.has(id), from + ' → ' + to + '#' + id);
}
console.log('検証完了', publicPages.size, 'ページ、診療案内', checked.size, '件、内部リンク', links.length, '件');
