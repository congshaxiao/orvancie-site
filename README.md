# orvancie-site

Orvancie — a small incense brand. Static site, no database, no build step.

## What this site does

- Homepage: hero (text + smoke photo in the arch), three scene cards with photos (yoga / meditation / sleep), a link to the shop, About, a guide entry, a subscribe block, and a contact section (email). A floating WhatsApp button sits in the corner.
- Shop (`/shop.html`): four handmade scents with prices in USD. There is no cart or checkout — ordering and shipping are confirmed on WhatsApp.
- Guides (`/blog/`): short SEO articles. Article URLs use English keywords, no dates, e.g. `/blog/how-to-burn-incense-sticks-for-sleep.html`.
- Site navigation on every page: Home / Shop / Guides / Contact.

## Deployment

Cloudflare Pages, connected to this repo:

- Production branch: `main`
- Build command: (empty)
- Output directory: repository root
- Preview deployments: on — every PR gets a preview link.

Merge to `main` = live on orvancie.com. `main` is protected; all changes go through a PR.

## Before going live

WhatsApp is filled in: the homepage floating button and the shop page buttons link to `https://wa.me/447851853342`.

## Adding an article

1. Write a new HTML file in `blog/`, following `blog/how-to-burn-incense-sticks-for-sleep.html`.
2. Add the new article's URL to `sitemap.xml` and one guide-card block to `blog/index.html`.
3. Once a URL is published, don't change it — it hurts SEO.

## Notes

- Product specs, ingredients, and burn times: only write data that has been formally provided. If a detail hasn't been provided, leave it out — don't invent it.
- Use "Handmade" for product and process wording across the site.
- Use American English spelling for new copy. Don't rewrite spelling in existing articles as part of unrelated changes.
- Photos live in `images/`; sources and license are recorded in `ASSETS.md`.
- The subscribe form posts to a Cloudflare Pages Function (`functions/api/subscribe.js`) that stores emails in KV (binding `SUBSCRIBERS`).
- The footer social links point to the QuietIncense accounts on Instagram, TikTok, Facebook, and Pinterest.
- No secrets, tokens, or private contact info in this repo.
- WhatsApp clicks send GA4 event `whatsapp_click` with `product` and `placement` parameters. Every WhatsApp link needs `data-product` (the scent name, or `general` for non-product links) and `data-placement` (where the link sits, e.g. `homepage_float`, `shop_product`). In GA4, register `product` and `placement` as custom dimensions to see them in reports; mark `whatsapp_click` as a key event if you want it counted as a conversion.
