# orvancie-site

Orvancie — a small incense brand. Static site, no database, no JavaScript, no build step.

## What this site does

- Homepage: hero (text + arched gradient, one WhatsApp button), three product placeholder cards, three scenes (yoga / meditation / sleep), a guide entry, and a contact section (email). No product yet.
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
- The product section uses a CSS placeholder box (`.product-media`) — no photos on the site right now. When our own product photos are ready, replace the placeholder div with an `<img class="product-media">` (same class, same layout).
- No secrets, tokens, or private contact info in this repo.
