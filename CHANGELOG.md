# Changelog

## v1.1.0 — Header and footer

- Header and footer now match the USLargestSalvageNetwork.com design: gold brand mark,
  gold Contact Us button, expanding mobile menu, and a footer with service discovery,
  disclaimer and legal links.
- The footer lists all 77 services in two collapsible groups.
- Added `wrangler.jsonc` so Cloudflare publishes `dist`, serves deep links and builds previews.

## v1.0.0 — React front end

- Added home, services catalog (77 services), service detail, payroll, bookkeeping, about,
  team, quality and security, contact and four legal pages.
- Preserved WordPress URLs and added redirects and security headers.
- Account and checkout URLs show an unavailable notice until the backend exists.
- Withheld 10 unconfirmed prices.
- Left out the old "free services" table, which conflicted with shop prices, the
  online tax calculator promotion on the services page, and famous-person quotes.
- Added tests and CI.
