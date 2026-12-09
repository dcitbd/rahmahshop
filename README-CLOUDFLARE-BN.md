# Rahmah Shop — Cloudflare KV ও Pages সেটআপ

এই সংস্করণে product, shop settings, stock এবং order Cloudflare KV-তে রাখা হয়। `localStorage` কেবল browser cart, temporary cache এবং প্রথমবার পুরোনো browser data migration-এর কাজে ব্যবহৃত হয়।

এই repository Cloudflare **Pages + Pages Functions** ব্যবহার করে। Git Integration দিয়ে Pages project deploy করুন; Workers Builds / `npx wrangler deploy` ব্যবহার করবেন না।

- Pages Function routes: `functions/api/*.js`
- Required KV binding: `RAHMAH_KV`
- Required Production secrets: `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`
- Build output directory: `.`
- Build command: blank (or `exit 0` if the dashboard requires a command)
- No Wrangler `.json`, `.jsonc`, or `.toml` config file is required for this Git-integrated Pages setup.

পূর্ণ বাংলা deployment নির্দেশিকা: [`CLOUDFLARE-SETUP-BN.md`](./CLOUDFLARE-SETUP-BN.md)
