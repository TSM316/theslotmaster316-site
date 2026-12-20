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
