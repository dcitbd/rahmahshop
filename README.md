# Rahmah Shop

Rahmah Shop — Cloudflare Workers + Static Assets + KV.

## Deploy

The Worker uses `wrangler.toml`. Cloudflare Workers Builds can keep its normal deploy command: `npx wrangler deploy`. The Wrangler `[build]` hook uploads the root `.env` file to encrypted Cloudflare Worker Secrets before the code deployment. The Worker keeps shop products, settings, orders and visitor carts in the existing `RAHMAH_KV` namespace.

## Admin login

There is one password field. Either `ADMIN_PASSWORD_1` or `ADMIN_PASSWORD_2` in the root `.env` file is accepted. The session uses an HttpOnly, Secure cookie; no browser localStorage is used.

**Keep the GitHub repository private.** The `.env` file is included so Cloudflare Workers Builds can upload the secrets automatically. Do not publish the repository or share the `.env` file.
