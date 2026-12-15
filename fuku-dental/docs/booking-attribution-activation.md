# F Dental booking attribution

## Runtime behavior

Only https://fshika.com can start the handoff. Cloudflare previews, local builds
and a build with NEXT_PUBLIC_HUBDENT_CLICK_IDS_ENABLED=false keep ordinary UTM
links. Five UTM keys are validated and retained in the current tab for 24 hours.
A new tagged arrival replaces the previous campaign. Legacy records lack an
expiry and are discarded.

An arrival with a valid gclid, wbraid or gbraid triggers a credentials-free,
no-referrer check of HubDent's F Dental capability. The check carries no ID.
The address bar is cleaned before analytics initialization. The browser holds
the candidate in memory and persists it only on a positive reply. On a full
page load the clinic status is checked again. Closed, timed-out or unavailable
checks leave UTM links alone. Set the clinic switches off to stop storage and
delivery at the server even for an already-open page.

Ordinary clicks, taps, keyboard activation and middle clicks submit an HTML form
using formdata to the exact clinic's booking entry endpoint. IDs are excluded
from href, custom analytics URLs and the redirect. The receiver validates the
origin and clinic, rechecks the settings, encrypts the selected ID and redirects
with HTTP 303. Context-menu links, special booking URLs, old browsers and clicks
before readiness use UTM-only links. Clarity stays enabled. The initial ad landing
request can still contain IDs at the CDN. Avoid logging its query string.
Browser cleanup cannot erase edge logs.

## Release and verification

- Record the actual review basis for consent-free measurement in the clinic
  settings before enabling capture or delivery. Never assert patient consent.
  Verify the published notice matches the operating policy.
- Confirm the configured secondary upload action and the two production
  environment switches, encryption key and OAuth connection. Staging stays off.
- Run npm run test:attribution, npm run lint and npm run build. Local CI fixtures
  must never be deployed. Publish through GitHub and Cloudflare following
  ../../DEPLOYMENT.md. Check /deployment.json and desktop/mobile booking links.
- Mock both origin checks and reservation requests locally. Avoid putting a
  synthetic click or a test booking into production. Google validateOnly checks
  the request shape. Verify real delivery separately with an eligible booking,
  job diagnostics and All conversions for the secondary action.
- To roll back, disable sending and capture in HubDent. For a site-only stop,
  set the build variable to false and rebuild through GitHub. UTM links and
  appointment processing continue independently of the optional measurement.
