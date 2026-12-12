# Rahmah Shop

Rahmah Shop runs on Cloudflare Workers, Static Assets, and Workers KV.

## Cloudflare Workers Builds

- Repository root must contain `wrangler.toml`, `worker.js`, `.env`, `public/`, `src/`, and `scripts/`.
- Connected Cloudflare Worker service name: `rahmahshop`.
- Workers Builds Deploy Command: `npx wrangler deploy`.
- Leave the Workers Builds Build Command empty; the Wrangler deploy command runs the `[build]` hook in `wrangler.toml`.
- The hook validates the root `.env` file and uploads its values as encrypted Worker Secrets before deployment.
- The secret-upload command uses the Worker name from Wrangler configuration. It does not target a second Worker name.

## Admin Login

The Admin page has one Password field. Either `ADMIN_PASSWORD_1` or `ADMIN_PASSWORD_2` in `.env` is accepted. No username or user ID is required. The session is stored in an HttpOnly cookie. The browser does not use localStorage or sessionStorage for authentication or cart persistence.

## Cloudflare Storage

Product, settings, orders, inventory, and visitor carts use the `RAHMAH_KV` Workers KV binding. Admin credentials are encrypted Worker Secrets, not KV records.

## Security

`.env` contains production credentials and is intentionally included for automated deployment. The GitHub repository MUST be Private before pushing this project. Never publish or share `.env`.
