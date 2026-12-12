# Rahmah Shop — Cloudflare Deployment

প্রজেক্টের সব ফাইল Repository-এর Root-এ থাকবে। একই Root-এ `wrangler.toml`, `worker.js`, `.env`, `public/` এবং `src/` থাকবে।

Cloudflare Workers Builds-এর Deploy command হবে:

`npx wrangler deploy`

Deploy চলার সময় `wrangler.toml`-এর build hook `.env` ফাইল খুঁজে তার Password ও Session Secret Cloudflare Worker Secrets-এ আপলোড করবে। `.env` ফাইল না পাওয়া গেলে Deploy স্পষ্ট Error দিয়ে বন্ধ হবে; JSON ফাইল প্রয়োজন নেই।

## Admin Login

একটি Password field-এ নিচের যেকোনো একটি পাসওয়ার্ড ব্যবহার করা যাবে:

- `Rahmah2026`
- `Admin@123`

কোনো Username বা User ID নেই। Session HttpOnly Cookie-তে থাকে। Browser localStorage বা sessionStorage ব্যবহার করা হয় না।

## Cloudflare Storage

Product, Settings, Order এবং Visitor Cart Cloudflare Workers KV (`RAHMAH_KV`) ব্যবহার করে। Admin credential Cloudflare Worker Secrets-এ থাকে, KV-তে নয়।

## নিরাপত্তা

`.env`-এ production password আছে এবং এটি GitHub-এ Push করতে হবে যাতে Deploy স্বয়ংক্রিয়ভাবে Worker Secrets সেট করতে পারে। তাই GitHub Repository অবশ্যই **Private** রাখতে হবে। `.env` `public/` ফোল্ডারে রাখবেন না।
