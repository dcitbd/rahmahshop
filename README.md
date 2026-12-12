# Rahmah Shop

Rahmah Shop runs on Cloudflare Workers, Static Assets, and Workers KV.

## Cloudflare Workers Builds

- Worker service name: `rahmahshop`.
- Repository root: `/` (the directory containing `wrangler.toml`).
- Build command: leave empty.
- Deploy command: `npx wrangler deploy`.
- The Wrangler `[build]` hook calls `scripts/upload-secrets.sh` during deploy.
- The script prefers the visible `rahmahshop.env` file and falls back to `.env`.
- Both files use dotenv `KEY=VALUE` syntax; no JSON file is used.

## Required KV Namespace Binding

Before deploying, connect the existing Cloudflare KV namespace used by this shop. The `RAHMAH_KV` binding requires its real namespace ID. See `KV-BINDING-SETUP-BN.md`, then run `sh scripts/configure-kv.sh YOUR_EXISTING_32_CHARACTER_KV_ID` before `npx wrangler deploy`. Do not create a new namespace if existing products and orders must be preserved.

## Admin Login

The Admin page has one Password field. Either `ADMIN_PASSWORD_1` or `ADMIN_PASSWORD_2` is accepted. No username or user ID is required. The session is stored in an HttpOnly cookie. The browser does not use localStorage or sessionStorage for authentication or cart persistence.

## Cloudflare Storage

Product, settings, orders, inventory, and visitor carts use the `RAHMAH_KV` Workers KV binding. Admin credentials are uploaded as encrypted Worker Secrets.

## Security

`rahmahshop.env` and `.env` contain production credentials. The repository MUST be Private before these files are pushed. Do not publish or share either file. If the repository was public while a credentials file was committed, rotate both passwords and the session secret.
