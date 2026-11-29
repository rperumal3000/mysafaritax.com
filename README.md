# MySafariTax

Public website for `mysafaritax.com`, replacing the WordPress site.

**Version:** v1.5.0  
**Status:** Public pages only. Accounts and checkout are not yet available.

## Architecture

- React, TypeScript, Material UI, Emotion and Vite, hosted on Cloudflare Workers static assets (`wrangler.jsonc`)
- Separate public-site repository; shared business capabilities come from PilotCore APIs
  (see the `rperumal3000/SalvagePilot` README)
- This release is static: no accounts, cart, checkout, payments, uploads or forms

| Path | Contents |
|---|---|
| `src/content/` | Page text, services and contact details converted from WordPress |
| `src/lib/` | Routing and catalog logic |
| `src/pages/`, `src/components/` | Screens and shared layout |
| `public/_redirects`, `public/_headers` | Old URL redirects and security headers |

## Site structure

| URL | Screen |
|---|---|
| `/` | Single page: about, solutions, bookkeeping, payroll, standards, team, contact, each numbered 01–07 |
| `/shop/` | All 77 services with icon, title, subtitle, description and price |
| `/legal/`, `/privacy/`, `/security/`, `/terms-of-service/` | Current policies (need legal review) |
| `/quality-and-security/` and other legal URLs | Earlier policy and terms text, linked from Legal |

Old URLs keep working: former page URLs scroll to their section, and `/product/<slug>/`
opens the Shop at that service.

Service subtitles, descriptions and icon names are in `src/content/service-details.json`.
Icons are text characters drawn with device fonts (`src/lib/icons.ts`), as in the USLN shop.

## Mobile first

Customers are mobile users, so page load speed and phone layout are priority 1. Check both
on a phone-sized screen before every release, and keep new code out of the first load.

## Header and footer

Both follow the design of the USLargestSalvageNetwork.com home page, with MySafariTax
branding and content. Below the header, a contact line shows the address, phone, email and
accepted card names. The footer has the USLN-style explore links and collapsible lists.

## Development

```bash
npm ci
npm test
npm run build
npm run dev
```

Cloudflare Workers Builds (Worker `mysafaritax-com`): build command `npm run build`, Node 22.18 or later.
`wrangler.jsonc` publishes `dist` and serves the app for deep links.

## Data rules

This repository is public. Never commit backups, database exports, customer data,
password hashes, credentials or tokens.

## Before production

- [ ] PilotCore backend: sign-in with existing passwords, accounts, orders, documents, checkout
- [ ] Confirm prices for services 17g, 25, 26, 30, 35, 36, 37, 38, 39 and 42 (currently withheld)
- [ ] Review legal pages (dated 2018) and the tax-calculator and audit-representation claims
- [ ] Verify team credentials, IRS authorization statements and the "Safari Inc." wording
- [ ] Add logo and images from the WordPress uploads backup
- [ ] Confirm accepted payment methods, working hours and the address shown in the contact line; add official card artwork if wanted
- [ ] Attorney review of the new Privacy, Security and Terms of Service pages
- [ ] Owner review of the rewritten page text, service descriptions and footer disclaimer
- [ ] Import current data from a fresh backup at cutover
