# Rahmah Shop — Cloudflare Workers Deployment

## Workers Builds

- Worker service name: `rahmahshop`.
- Repository Root: `/` (যে ফোল্ডারে `wrangler.toml` আছে)।
- Build Command: ফাঁকা রাখুন।
- Deploy Command: `npx wrangler deploy`।
- Deploy-এর সময় Wrangler-এর `[build]` hook `scripts/upload-secrets.sh` চালায়।
- Script প্রথমে দৃশ্যমান `rahmahshop.env` খোঁজে; এটি না থাকলে `.env` ব্যবহার করে।
- GitHub-এর browser upload-এ hidden `.env` বাদ পড়লেও `rahmahshop.env` দৃশ্যমান থাকে এবং upload হয়।

## KV Namespace ID (অবশ্যই প্রয়োজন)

`RAHMAH_KV` binding-এর জন্য Cloudflare-এর existing KV namespace ID আবশ্যক। আগের namespace-এর ID বের করে deploy-এর আগে চালান: `sh scripts/configure-kv.sh YOUR_EXISTING_32_CHARACTER_KV_ID`। বিস্তারিত `KV-BINDING-SETUP-BN.md` ফাইলে দেওয়া আছে। পুরোনো অর্ডার/প্রোডাক্ট ডেটা রাখতে নতুন KV namespace তৈরি করবেন না।

## Admin Login

একটি Password field থাকবে। নিচের যেকোনো একটি পাসওয়ার্ড ব্যবহার করা যাবে:

- `Rahmah2026`
- `Admin@123`

কোনো Username বা User ID নেই। Session HttpOnly Cookie-তে থাকে। Browser localStorage বা sessionStorage authentication বা cart persistence-এর জন্য ব্যবহার করা হয় না।

## Storage

Product, Settings, Order, Inventory এবং Visitor Cart `RAHMAH_KV` Cloudflare Workers KV binding ব্যবহার করে। Admin credentials encrypted Worker Secrets হিসেবে upload হয়। কোনো JSON configuration file প্রয়োজন নেই।

## Security

`rahmahshop.env` এবং `.env`-এ production credentials আছে। এই ফাইল Push করার আগে GitHub Repository অবশ্যই Private করুন। Public repository-তে এগুলো Push করবেন না। যদি credentials public repository-তে আগে commit হয়ে থাকে, দুইটি password এবং session secret পরিবর্তন করুন।
