# Rahmah Shop — Cloudflare Deploy ও Admin Login

## Deploy

1. ZIP Extract করে সব ফাইল GitHub Repository-এর root-এ Push করুন।
2. Cloudflare Workers Builds-এর Deploy command `npx wrangler deploy` থাকলেই হবে।
3. Git push-এর পর Cloudflare Deploy চললে `wrangler.toml`-এর build hook স্বয়ংক্রিয়ভাবে `.env` থেকে Worker Secrets আপলোড করবে এবং তারপর Worker deploy হবে।

## Admin Login

- `Rahmah2026`
- `Admin@123`

একটি Password field-এই যেকোনো একটি ব্যবহার করুন। Username নেই। Session `HttpOnly` cookie-তে থাকে। Admin login-এর জন্য localStorage বা KV credential record ব্যবহার হয় না।

## Cloudflare Storage

দোকানের Product, Settings, Order, Inventory এবং Visitor Cart আগের `RAHMAH_KV` binding-এ থাকে। Browser localStorage ব্যবহার করা হয় না। Cart-এর আলাদা HttpOnly cookie ID দিয়ে Cloudflare KV-তে সংরক্ষণ হয়।

## গুরুত্বপূর্ণ নিরাপত্তা

এই ZIP-এ `.env` ফাইল আছে, কারণ Cloudflare Workers Builds সেটি deploy hook দিয়ে Cloudflare Worker Secrets-এ পাঠায়। তাই GitHub Repository অবশ্যই **Private** রাখবেন। Public repository করলে `.env`-এর পাসওয়ার্ড সবাই দেখতে পারবে। `.env`-কে `public/` ফোল্ডারে রাখবেন না।
