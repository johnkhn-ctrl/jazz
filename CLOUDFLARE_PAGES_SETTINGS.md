# Cloudflare deployment settings

This version includes a required deploy command.

## Option A — Cloudflare Pages connected to GitHub

Use these settings in Cloudflare Pages:

- Framework preset: `None`
- Root directory: blank, `/`, or repository root
- Build command: `npm run build`
- Build output directory: `public`
- Deploy command, if Cloudflare asks for one: `npm run deploy`
- Node.js version: `20` or newer

If your Cloudflare Pages project name is not `responsive-restaurant-menu-cloudflare-pages`, add an environment variable:

```text
CF_PAGES_PROJECT_NAME=your-real-cloudflare-pages-project-name
```

## Option B — GitHub Actions deployment

The repo includes:

```text
.github/workflows/cloudflare-pages-deploy.yml
```

For this method, add these GitHub repository secrets:

```text
CLOUDFLARE_API_TOKEN
CLOUDFLARE_ACCOUNT_ID
```

And optionally add this GitHub repository variable:

```text
CF_PAGES_PROJECT_NAME=your-real-cloudflare-pages-project-name
```

## Important project structure

Keep these folders at the repository root:

```text
public/
functions/
package.json
wrangler.toml
```

Do not upload only the `public` folder if you want `/api/menu`, `/api/orders`, and other backend routes to work.

After deployment, test:

```text
/api/health
/api/menu
```

Both should return JSON.
