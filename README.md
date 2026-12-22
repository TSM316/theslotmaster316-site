# The Slot Master 316

Flagship site for Corey, The Slot Master 316.

Live every Sunday at 9:00 PM CT on YouTube and X.

## Shop URL

All merch links are built from `SHOP_BASE_URL` in `src/config.ts`:

```ts
import.meta.env.VITE_SHOP_BASE_URL || "https://shop.theslotmaster316.com"
```

Set `VITE_SHOP_BASE_URL` at build time to point the store at a different domain.

## Scripts

```bash
npm install
npm run dev
npm run build
```

## Maintaining the homepage

- Run `npm ci`, `npm run lint` and `npm run build` before publishing. The static host serves `dist`.
- When replacing a shirt image, update the full-size WebP and both variants (`-400.webp` and `-800.webp`) in `public/images`. The portrait uses a single WebP. Keep the original PNGs for shared URLs and link previews.
- Update the featured replay in `src/config.ts` and the four hand-picked highlights in `src/data/streams.ts`. YouTube supplies the current stream list. The countdown uses Central time and does not query broadcast status.
- Legacy pages in `public` use instant HTML redirects. If moving them to Render HTTP 301 rules, remove the corresponding static pages in the same release because existing files take priority. Check both direct and trailing-slash visits. Keep the custom 404 for other unknown URLs.
