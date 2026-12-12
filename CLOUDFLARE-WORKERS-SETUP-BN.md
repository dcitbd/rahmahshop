# Rahmah Shop — Cloudflare Workers Deployment

## Cloudflare Workers Builds

- Worker service name: `rahmahshop`.
- Repository Root: `/` (the root containing `wrangler.toml`).
- Build Command: ফাঁকা রাখুন।
- Deploy Command: `npx wrangler deploy`.
- Deploy করার আগে `wrangler.toml`-এর build hook `scripts/upload-secrets.sh` চালায়। এটি Root-এর `.env` যাচাই করে Cloudflare Worker Secrets-এ Password ও Session Secret পাঠায়।

## Admin Login

একটি Password field থাকবে। নিচের যেকোনো একটি পাসওয়ার্ড ব্যবহার করা যাবে:

- `Rahmah2026`
- `Admin@123`

কোনো Username বা User ID নেই। Session HttpOnly Cookie-তে থাকে। Browser localStorage বা sessionStorage ব্যবহার করা হয় না।

## Storage

Product, Settings, Order, Inventory এবং Visitor Cart `RAHMAH_KV` Cloudflare Workers KV binding ব্যবহার করে। Admin credentials Cloudflare Worker Secrets-এ থাকে।

## Security

`.env`-এ production credentials আছে এবং এটি স্বয়ংক্রিয় Deploy-এর জন্য repository-তে রাখা হয়েছে। তাই GitHub Repository অবশ্যই Private হতে হবে। Public repository-তে `.env` push করবেন না।
