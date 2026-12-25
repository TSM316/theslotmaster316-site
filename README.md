# The Slot Master 316

Flagship site for Corey, The Slot Master 316.

Live every Sunday at 9:00 PM CT on Twitch, YouTube and X.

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

## Fonts and first paint

- The two Latin WOFF2 files in `src/fonts` are local copies of the original Bebas Neue 400 and Inter variable fonts. Keep the corresponding notices in `public/fonts` when updating the files.
- Bebas Neue is embedded in the CSS. The system font may stay in use for body text on a slow first visit. Inter is preloaded only from 48rem up, so it does not compete for early mobile bandwidth.
- The page builder inlines the single compiled stylesheet up to 64 KiB. It keeps Vite’s normal stylesheet links for larger or split bundles. Inspect the built pages if asset names or stylesheets change.
- Check both cold and cached loads, including the Sunday live state. Compare layout shifts and paint timings under the same conditions and verify the browser makes no Google Fonts requests.

## Maintaining the homepage

- Run `npm ci`, `npm run lint` and `npm run build` before publishing. The static host serves `dist`.
- When replacing a shirt image, update the full-size WebP and both variants (`-400.webp` and `-800.webp`) in `public/images`. The portrait uses a single WebP. Keep the original PNGs for shared URLs and link previews.
- The latest uploads player uses the channel's automatic YouTube uploads playlist. Live links go to the channel's `/live` page. The countdown uses Central time and does not query broadcast status. Manage the featured replay in `src/config.ts`.
- The “Refresh homepage video cards” GitHub Action checks YouTube’s public feeds every six hours, keeps the four newest uploads other than the featured replay and only commits if `src/data/streams.ts` changes. It retries temporary feed errors, falls back to the uploads playlist page, and leaves the last good cards in place if YouTube is unreachable. To check a refresh or run it manually, use the Actions tab. Run `python3 -B scripts/test_youtube.py` before editing `scripts/refresh-youtube.py`. The player updates independently of these cards.
- When changing shirt options, check the current catalog first. Match the fabric names in `src/data/products.ts` to the front photos in `src/data/shirtPhotos.ts` and `public/images/tees/`. Fourthwall links require both a color and a size. After catalog or price changes, run `python3 scripts/refresh-tee-variants.py`, review the changes to `src/data/teeVariants.json`, then run `python3 scripts/refresh-tee-variants.py --check`. Test a new link on the hosted product page after its scripts load. Unmapped colors use the ordinary product link with a reminder to select the color again.
- Set the public GA4 measurement ID as `VITE_GA_MEASUREMENT_ID` at build time. Without it, analytics and the consent prompt stay off. With it, an explicit opt-in enables page views, `shop_click`, `stream_click`, `membership_click`, `replay_click` and `shirt_color_select`. For `membership_click`, `destination` is `twitch` or `youtube`. These events count outbound clicks only. No subscription, checkout or order data comes from them. The privacy page is at `/privacy/`.
- The production build renders the homepage, video guide, podcast, contact and about pages to static HTML and then hydrates the interactive elements in the browser. Keep the Render build command on `npm run build`, since bare `vite build` only builds the client. Serve only `dist`.
- For new pages, update `src/pages.ts`, `src/components/Guide.tsx`, `src/prerender.tsx`, navigation and `public/sitemap.xml`. Keep canonical URLs and sitemap entries identical. The public site uses the domain without www. The product and video lists use the same catalog and upload data in the HTML and structured data. Do not add sale, rating or live status markup inferred from a schedule.
- The legacy media and shop pages in `public` use instant HTML redirects. If moving them to Render HTTP 301 rules, remove the corresponding static pages in the same release because existing files take priority. Check both direct and trailing-slash visits. Keep the custom 404 for other unknown URLs.

## 316 News Drop

The homepage and video guide share the same news component and snapshot. Link to `/#news` or `/videos#news`. Top stories shows the four newest jackpot reports and four newest gambling headlines, in date order. The filters open up to twelve stories per topic. Timestamps are shown in Central time. Date-only releases retain their publisher's calendar date.

The “Refresh jackpot and gambling news” GitHub Action checks the publisher feeds at minute 41 every third hour UTC and can be run from the Actions tab. It saves changes only to `src/data/news.json`. A new commit triggers a normal Render build. An unchanged feed avoids a deploy. A failure leaves the last saved headlines in place. An already open browser tab picks up published changes on the next page load.

Run `python3 -B scripts/test_news.py` before editing the feed list or matching rules in `scripts/refresh_news.py`. Its action log lists the count per publisher. It keeps links, source, date, topic and headline only. The feed is automatically selected and may need editorial review. To correct a headline, edit its title in the JSON snapshot while keeping the same URL. To exclude a recurring item, also adjust the feed selection rules. The server and browser use the same snapshot and the site does not depend on live publisher requests.
