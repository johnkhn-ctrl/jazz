# Responsive Restaurant Menu — Cloudflare Pages Full Stack

A mobile-first restaurant digital menu web app with Cloudflare Pages Functions backend routes.

## Features

- Fully responsive frontend for phones, tablets, laptops, desktops, portrait, and landscape
- Arabic/English language toggle with RTL support
- Sticky mobile category tabs
- Bottom mobile cart bar
- Desktop/tablet sticky cart panel
- Item customization modal / mobile bottom sheet
- Waiter-readable order summary screen
- Cloudflare Pages Functions API:
  - `/api/health`
  - `/api/menu`
  - `/api/categories`
  - `/api/menu/:id`
  - `/api/orders`
- Optional Cloudflare D1 order storage

## Local test

```bash
npm install
npm run start
```

Open:

```text
http://localhost:3000
```

## Cloudflare deployment

This version includes a deploy command:

```bash
npm run deploy
```

The deploy script runs validation and then runs:

```bash
wrangler pages deploy public --project-name responsive-restaurant-menu-cloudflare-pages
```

If your Cloudflare project has a different name, set this environment variable before deploying:

```bash
CF_PAGES_PROJECT_NAME=your-project-name npm run deploy
```

On Windows PowerShell:

```powershell
$env:CF_PAGES_PROJECT_NAME="your-project-name"; npm run deploy
```

See `CLOUDFLARE_PAGES_SETTINGS.md` for the dashboard/GitHub setup.

## Optional D1 setup for permanent order history

The app works without D1 and still shows the waiter order screen. To permanently store orders, create a D1 database and add its binding as `DB` in `wrangler.toml`.

Then run:

```bash
npx wrangler d1 execute restaurant_orders --remote --file=./schema.sql
```
