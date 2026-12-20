# orvancie-site

Orvancie — a small incense brand. Static site, no database, no JavaScript, no build step.

## What this site does

- Homepage: hero (text + smoke photo in the arch, one WhatsApp button), three scene cards with photos (yoga / meditation / sleep), About, a guide entry, a subscribe block, and a contact section (email). No product yet.
- Guides (`/blog/`): short SEO articles. Article URLs use English keywords, no dates, e.g. `/blog/how-to-burn-incense-sticks-for-sleep.html`.
- No store yet. Orders go through chat; price and shipping are confirmed in chat.

## Deployment

Cloudflare Pages, connected to this repo:

- Production branch: `main`
- Build command: (empty)
- Output directory: repository root
- Preview deployments: on — every PR gets a preview link.

Merge to `main` = live on orvancie.com. `main` is protected; all changes go through a PR.

## Before going live

WhatsApp is filled in: the homepage chat button links to `https://wa.me/447851853342`.

## Adding an article

1. Write a new HTML file in `blog/`, following `blog/how-to-burn-incense-sticks-for-sleep.html`.
2. Add one guide-card block to `blog/index.html` and one URL to `sitemap.xml`.
3. Once a URL is published, don't change it — it hurts SEO.

## Notes

- No prices on the site yet — price and shipping are confirmed in chat.
- Photos live in `images/`; sources and license are recorded in `ASSETS.md`.
- The subscribe block is front-end only (a mailto form) — no backend, no mailing list yet. A signup backend can be wired up later, when there's real traffic.
- The QuietIncense social links in the footer are placeholders — replace them with the real URLs.
- No secrets, tokens, or private contact info in this repo.
- WhatsApp clicks send GA4 event `whatsapp_click` with `product` and `placement` parameters (from `data-product` / `data-placement` attributes). In GA4, register `product` and `placement` as custom dimensions to see them in reports; mark `whatsapp_click` as a key event if you want it counted as a conversion.
