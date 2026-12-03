# orvancie-site

Orvancie — a small incense brand. Static site, no database, no JavaScript, no build step.

## What this site does

- Homepage: brand, a product section (CSS placeholder box, no product yet), and a chat button (WhatsApp) for orders.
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

Fill in the WhatsApp placeholder in `index.html`:

- `YOUR-WHATSAPP-NUMBER` → WhatsApp number, digits only with country code

Until then the chat button is a placeholder link — don't share the site publicly.

## Adding an article

1. Write a new HTML file in `blog/`, following `blog/how-to-burn-incense-sticks-for-sleep.html`.
2. Add one line to `blog/index.html` and one URL to `sitemap.xml`.
3. Once a URL is published, don't change it — it hurts SEO.

## Notes

- No prices on the site yet — price and shipping are confirmed in chat.
- The product section uses a CSS placeholder box (`.product-media`) — no photos on the site right now. When our own product photos are ready, replace the placeholder div with an `<img class="product-media">` (same class, same layout).
- No secrets, tokens, or private contact info in this repo.
