# Tumpees — MVP website

Vite + React, GSAP (ScrollTrigger) + Lenis smooth scroll. Cart is stored in the browser; checkout sends the order to WhatsApp.

## Run

```bash
npm install
npm run dev        # http://localhost:5173 (also on your Wi-Fi, see the "Network" URL Vite prints — open it on your phone)
npm run build      # static site in dist/ — deploy to Vercel / Netlify / any static host
```

The build is portable: it uses hash routing (`/#/shop`) and relative asset paths (`base: './'`), so `dist/` works on any static host or sub-path with no SPA-fallback/redirect config.

## Edit content

Everything editable lives in `src/data/products.js`:

- `BRAND` — **WhatsApp number (placeholder `919876543210`)**, email, address (dummy Chandigarh address), free-shipping threshold, shipping fee, Instagram link.
- `PRODUCTS` — names, **placeholder prices/MRPs**, colours → images, sizes, descriptions, specs.
- `CATEGORIES` — shop categories and their tile images.

Images live in `public/img/` (WebP), videos in `public/video/`.

## Image sources

- Brand photos from the Drive folder (used first everywhere).
- Generated with ElevenLabs (new items with no photos yet): `newborn-blue`, `newborn-mint`, `booties-duck`, `beanie-bear`, `rattle-elephant`, `bibs-set`, `romper-coral`, plus `video/hero.mp4` and `video/yarn.mp4`. Replace them with real photos as products are shot.
- The two "photo films" on the home & story pages are animated in code from brand photos (`PhotoFilm` in `src/components/Media.jsx`).

## Placeholder copy to confirm

Shipping times (3–5 days), 7-day exchange policy, "premium wool blend"/yarn materials, and the newsletter form (not wired to a mailing service yet).
