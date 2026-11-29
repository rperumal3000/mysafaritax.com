# Changelog

## v1.5.0 — Light home hero, Zelle and working hours

- The top of the home page now has a light background; the numbered section index stays dark.
- Added Zelle to the accepted payments in the contact line.
- Added working hours to the contact line after the email address.
- Removed Sunday working hours.

## v1.4.0 — Fixed contact line and call or email choice

- The contact line now stays on screen with the header, in a compact form on phones.
- Request service in the Shop offers a choice of calling or emailing.
- Removed the earlier Terms of Service and 2018 Privacy Statement links from the footer.

## v1.3.0 — Numbered sections, contact line and footer lists

- Renamed Quality & Security to Our Standards.
- Home sections are numbered 01–07, with a numbered section index at the top.
- The full standards policy now expands on the home page.
- Added a contact line under the header with address, phone, email and accepted cards.
- Added the USLN-style footer explore links and collapsible service and policy lists.

## v1.2.0 — Single-page site and Shop

- The home page is now one page with sections; menu links scroll to them.
- Renamed Services to Shop. Each service has an icon, title, subtitle, detailed
  description and price. Old service and product URLs open the Shop.
- Rewrote page text in a corporate style. Left out the payroll accuracy guarantee,
  free consultation, tax calculator and audit-representation promotions, and the team's
  university credential from the new text. The full quality and security policy is unchanged.
- Footer matches the USLN footer: brand, disclaimer, copyright and links.
- Added Legal, Privacy, Security and Terms of Service pages and footer links. Earlier
  policy documents stay available from the Legal page.
- Mobile speed: the Shop loads only when opened, fonts no longer block the first screen,
  hashed assets are cached long term, and off-screen Shop cards are not laid out.
- Mobile design: 44px buttons, full-width actions and shorter Shop cards with "Read more".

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
