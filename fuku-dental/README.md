# F Dental Office website

Static Next.js site for F Dental Office Toyosu Prime Square.

## Local development

```bash
npm ci
npm run dev
```

The application directory is `fuku-dental`. Production validation is:

```bash
npm run lint
npm run build
```

The static export is written to `out`. Do not deploy that directory directly
to production.

## Content

Blog content is read from microCMS during the static build. Local and Cloudflare
builds require the configured microCMS service domain and API key environment
variables. Never commit their values.

## Deployment

GitHub `main` is the only production source. Cloudflare Pages builds from the
repository root with:

```bash
npm --prefix fuku-dental ci && npm --prefix fuku-dental run build
```

See [`../DEPLOYMENT.md`](../DEPLOYMENT.md) for branch protection, preview,
publication, verification, and recovery steps.

## Analytics

The production site enables GA4 session cookies only for Japan, with a denied
fallback and advertising storage off. Clarity remains cookieless.
Microsoft Clarity also uses strict masking in the project settings. Embedded
Google Maps load automatically and may use Google-managed storage. GA4 tracks page views and `web_reservation_click`. Clarity also receives
`phone_click`
through `components/AnalyticsTracker.tsx`. Meta Pixel and other advertising
tags are not loaded. Allowlisted UTM parameters are kept in tab-scoped
`sessionStorage` and appended to HubDent reservation links; advertising click
identifiers are kept only after HubDent confirms that the clinic is enabled.
The website posts them to HubDent separately from the visible link. No Google
Ads uploader runs on the website. See [the release notes](docs/booking-attribution-activation.md)
for verification and rollback.
