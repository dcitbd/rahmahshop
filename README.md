# Rahmah Shop

Rahmah Shop runs on Cloudflare Workers, Static Assets, and Workers KV.

## Deployment

- The repository root contains `wrangler.toml`, `worker.js`, `public/`, `src/`, and `.env`.
- Cloudflare Workers Builds deploy command: `npx wrangler deploy`.
- During `wrangler deploy`, the Wrangler build hook locates `.env` in the repository workspace and uploads its entries as encrypted Worker Secrets using `wrangler versions secret bulk`.
- The build hook stops with a clear message if `.env` is missing. It does not require a JSON file.
- `RAHMAH_KV` stores shop settings, products, orders, and visitor carts. Admin credentials are Worker Secrets, not KV records.

## Admin login

The Admin page has one password field. Either `ADMIN_PASSWORD_1` or `ADMIN_PASSWORD_2` from `.env` is accepted. A successful login creates an HttpOnly, Secure session cookie. The browser does not use `localStorage` or `sessionStorage` for authentication or cart persistence.

## Security

`.env` contains production credentials and is intentionally included for automatic deployment. Keep the GitHub repository **Private** and do not share the file. The `.env` file is outside `public/` and is not published as a static asset.
