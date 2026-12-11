# HubDent click-ID handoff — activation checklist

Status: implementation for review, **default OFF**. This change does not enable
HubDent capture or Google Ads sending. No production conversion is created by tests.

## Behavior

- Build-time `NEXT_PUBLIC_HUBDENT_CLICK_IDS_ENABLED=true` allows `gclid`, `wbraid`,
  and `gbraid` plus the five existing UTM parameters. Any other value is OFF.
- IDs are case-sensitive, 1–1024 ASCII alphanumeric/underscore/hyphen characters.
  UTMs are limited to 200 characters with no control characters. Duplicate values
  are rejected. New explicit arrivals replace the entire record, avoiding mixtures
  of campaigns and click IDs. The cleaned landing page's history marker preserves
  attribution on reload without extending its lifetime.
- Tab-scoped sessionStorage lasts at most 24 hours, checked when read/used.
  Expired data is removed on the next interaction/load, not by a background timer.
  Legacy records without timestamps are discarded. OFF purges stored click IDs.
- Forward only to HTTPS `hubdent.net/web-booking` for F Dental's exact `clinic_id`.
  Keep other booking parameters. Links keep native keyboard/new-tab behavior;
  click, middle-click and context-menu handlers refresh expired values.
- Capture and address-bar cleanup run before hydration and analytics. Next's
  history state is preserved. Storage/history errors do not disable booking.
  Blocked storage loses attribution across a full reload; booking itself works.
- Browser cleanup does **not** erase the initial request from Cloudflare, proxies,
  access logs or monitoring. Inspect/redact these before activation. The outgoing
  HubDent request necessarily contains the identifier; HubDent must also redact
  its edge/application logs and strip the URL before analytics.
- Custom page/contact analytics redact click IDs. The HTTP referrer is limited to
  the origin; booking anchors use `noreferrer`. GA4 automatic events require the
  separate setting changes below. Do not treat custom-event sanitization as proof
  that all third-party collection is safe.

## Required before enabling the HP build flag

1. Record an actual review of applicable policy/consent and data handling. Do not
   invent a review reference or send `GRANTED` without a basis. Confirm the privacy
   notice covers the actual recipients, purpose, retention and identifiers. This
   technical checklist does not establish that consent is unnecessary.
2. Update the published privacy notice: the current notice explicitly says that
   click IDs are not included. Prepare and approve wording for the intended
   deployment before setting the flag. Keep the current wording while OFF.
3. In GA4 Admin → Data streams → this site's stream → Enhanced measurement,
   disable automatic **outbound clicks** and **page views on browser history
   changes**. Check the connected Google tag's automatic event detection as well.
   The application already emits sanitized contact events and route page views.
   Verify requests contain no test ID, including any extra tags/linked destinations.
4. Clarity is omitted when this flag is ON because its clicked/referrer URLs are
   not covered by text masking. Approve the loss of Clarity recordings before
   activation. If recordings must continue, redesign the handoff first.
5. Inspect Cloudflare and HubDent access/error/analytics logs and retention settings
   for query strings. A URL replacement alone is insufficient.
6. Verify HubDent's clinic IDs, capture gate, encryption, API credentials and
   policy-review record in staging. Keep sending OFF until separately approved.

Sources reviewed 2026-12-08:
- https://support.google.com/analytics/answer/9216061
- https://support.google.com/analytics/answer/12131703
- https://learn.microsoft.com/clarity/faq (URL masking excludes clicked/referrer URLs)
- https://support.google.com/google-ads/answer/2998031

## Verification and release

- Run `npm run test:attribution`, `npm run lint`, and the static build.
- Local/CI builds may use `GITHUB_ACTIONS=true` to create a clearly labeled blog
  fixture without CMS credentials. **Never publish that fixture build.** Cloudflare
  builds must use their existing CMS credentials through the GitHub integration.
- Confirm OFF preview: UTM still reaches the booking link; IDs are removed from
  storage/link/address bar; booking and phone links still work on desktop/mobile.
- Test ON only in an isolated local fixture with synthetic IDs and no third-party
  network calls. Test normal click, middle-click/new-tab, reload, internal route,
  expiry, new campaign and blocked storage. Do not submit a fake production booking.
- A controlled staging handoff can test capture and encryption with sending OFF.
  Mock IDs cannot verify Google attribution. API `validateOnly` also does not prove
  an event has been attributed.
- Publish via a reviewed PR to `main` and verify `/deployment.json` per
  `../../DEPLOYMENT.md`. The flag is a **Cloudflare Pages build environment**
  variable, requiring a rebuild; it is not a HubDent or Vercel setting.
- Enable server sending only after the remaining operational conditions and final
  approval. Verify a legitimate eligible booking, API acceptance, asynchronous
  diagnostics and Google Ads attribution. The secondary goal appears in
  “All conversions”; API acceptance alone is not proof of attribution.

## Rollback

Set the HP flag OFF, rebuild through Cloudflare's GitHub integration, and disable
HubDent capture/sending as appropriate. The OFF runtime removes stored click IDs
when a tab next loads the new build. Already-open pages still run their old code;
server gates remain the immediate stop switch. Existing appointments are unchanged.

## Verification performed on 2026-12-08

- 15 automated cases passed, including real GA initialization/custom event
  payload redaction, TTL, reload markers, all three IDs, campaign isolation,
  malformed/blocked storage, URL allowlist and default-OFF purging.
- Static build and TypeScript passed with the flag OFF and ON using the CI-only
  CMS fixture. Full ESLint: zero errors, 243 existing warnings. Changed-file lint
  also passed.
- Local browser under a restrictive CSP blocking external scripts/connections:
  OFF retained UTM across internal navigation and removed the synthetic ID;
  ON retained the synthetic ID in the exact clinic's link after a full reload
  and internal navigation; address bar had no click ID; Clarity script absent ON.
  The booking CTA and phone link rendered at desktop and 390px mobile width.
- No test booking, Google ingest, account setting change or production deployment
  was performed. Native navigation to the production booking link was not clicked.
  The CSP test does not verify the current GA4/Clarity account configuration.
