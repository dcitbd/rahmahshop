# Rahmah Shop — Cloudflare Workers Deployment

## Workers Builds

- Worker service name: `rahmahshop`.
- Repository Root: `/` (যে ফোল্ডারে `wrangler.toml` আছে)।
- Build Command: ফাঁকা রাখুন।
- Deploy Command: `npx wrangler deploy`।
- Deploy-এর সময় Wrangler-এর `[build]` hook `scripts/upload-secrets.sh` চালায়।
- Script প্রথমে দৃশ্যমান `rahmahshop.env` খোঁজে; এটি না থাকলে `.env` ব্যবহার করে।
- GitHub-এর browser upload-এ hidden `.env` বাদ পড়লেও `rahmahshop.env` দৃশ্যমান থাকে এবং upload হয়।

## Admin Login

একটি Password field থাকবে। নিচের যেকোনো একটি পাসওয়ার্ড ব্যবহার করা যাবে:

- `Rahmah2026`
- `Admin@123`

কোনো Username বা User ID নেই। Session HttpOnly Cookie-তে থাকে। Browser localStorage বা sessionStorage authentication বা cart persistence-এর জন্য ব্যবহার করা হয় না।

## Storage

Product, Settings, Order, Inventory এবং Visitor Cart `RAHMAH_KV` Cloudflare Workers KV binding ব্যবহার করে। Admin credentials encrypted Worker Secrets হিসেবে upload হয়। কোনো JSON configuration file প্রয়োজন নেই।

## Security

`rahmahshop.env` এবং `.env`-এ production credentials আছে। এই ফাইল Push করার আগে GitHub Repository অবশ্যই Private করুন। Public repository-তে এগুলো Push করবেন না। যদি credentials public repository-তে আগে commit হয়ে থাকে, দুইটি password এবং session secret পরিবর্তন করুন।
