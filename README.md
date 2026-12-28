# Personal Portfolio

Devin Sit's personal portfolio site, built with React, TypeScript, and Vite.

## Development

```sh
npm install
npm run dev      # dev server on http://localhost:3000
npm run build    # production build into dist/
npm run preview  # serve the built dist/ locally on port 3000
npm run lint     # ESLint
```

Node.js version is pinned in `.nvmrc` (and `.tool-versions` for mise/asdf);
`package.json` requires Node `>=22.13.0`.

## Deployment: Cloudflare Pages (Git integration)

This is a purely static site — no backend or server config is needed. The
build output (`dist/`) is served as-is by Cloudflare Pages, which enforces
HTTPS automatically. Vite copies `public/_headers` into `dist/` on every build:

- `public/_headers` — immutable caching for content-hashed `/assets/*`
  files; `index.html` is always revalidated.
- SPA fallback is built into Pages: unknown paths serve the root
  `index.html`, so no `_redirects` file is needed (a `/* → /index.html`
  rule is rejected as an infinite loop). Do not add a top-level `404.html`,
  which would disable that fallback.

### One-time setup in the Cloudflare dashboard

1. **Workers & Pages → Create → Pages → Connect to Git**, and select this
   repository.
2. Set the build configuration:
   - **Framework preset:** Vite (or None — the settings below are equivalent)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (leave blank)
3. Add the environment variable **`NODE_VERSION` = `26.15.1`** under
   *Settings → Environment variables* (Cloudflare Pages also reads `.nvmrc`,
   but the explicit variable takes precedence).
4. Deploy. Every push to the production branch then triggers a new
   deployment, and pull requests get preview deployments automatically.

No `wrangler.toml` is needed for Git-connected Pages deployments. Only add
one if switching to manual deploys with `wrangler pages deploy dist`.
