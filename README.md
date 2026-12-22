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
- The latest uploads player uses the channel's automatic YouTube uploads playlist. Live links go to the channel's `/live` page. The countdown uses Central time and does not query broadcast status. Manage the featured replay in `src/config.ts`.
- The “Refresh homepage video cards” GitHub Action checks YouTube’s public feed every six hours, keeps the four newest uploads other than the featured replay and only commits if `src/data/streams.ts` changes. A failed fetch leaves the last good cards in place. To check a refresh or run it manually, use the Actions tab. The player updates independently of these cards.
- When changing shirt options, check the current catalog first. Match the fabric names in `src/data/products.ts` to the front photos in `src/data/shirtPhotos.ts` and `public/images/tees/`. Customers choose the color again at Fourthwall.
- Set the public GA4 measurement ID as `VITE_GA_MEASUREMENT_ID` at build time. Without it, analytics and the consent prompt stay off. With it, an explicit opt-in enables page views, `shop_click`, `stream_click`, `replay_click` and `shirt_color_select`. No checkout or order data comes from these events. The privacy page is at `/privacy/`.
- The production build renders the homepage, video guide, podcast, contact and about pages to static HTML and then hydrates the interactive elements in the browser. Keep the Render build command on `npm run build`, since bare `vite build` only builds the client. Serve only `dist`.
- For new pages, update `src/pages.ts`, `src/components/Guide.tsx`, `src/prerender.tsx`, navigation and `public/sitemap.xml`. Keep canonical URLs and sitemap entries identical. The public site uses the domain without www. The product and video lists use the same catalog and upload data in the HTML and structured data. Do not add sale, rating or live status markup inferred from a schedule.
- The legacy media and shop pages in `public` use instant HTML redirects. If moving them to Render HTTP 301 rules, remove the corresponding static pages in the same release because existing files take priority. Check both direct and trailing-slash visits. Keep the custom 404 for other unknown URLs.
