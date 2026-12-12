# Rahmah Shop — Cloudflare KV সংযোগ (অবশ্যই প্রয়োজন)

অর্ডার তৈরি, অর্ডার ট্র্যাকিং, স্টক আপডেট, কার্ট এবং অ্যাডমিনের ডেটা সংরক্ষণ Cloudflare Workers KV-তে হয়। Worker-এর binding name অবশ্যই `RAHMAH_KV` হতে হবে।

## আগে থেকে থাকা ডেটা নিরাপদে সংযুক্ত করুন

1. Cloudflare Dashboard → **Workers & Pages** → **KV** খুলুন।
2. আগে Rahmah Shop-এর ডেটা যে KV namespace-এ সংরক্ষণ করা হয়েছিল, সেই একই namespace নির্বাচন করুন। নতুন namespace তৈরি করবেন না—নতুন namespace হলে পুরোনো অর্ডার/প্রোডাক্ট দেখা যাবে না।
3. সেই namespace-এর **ID** কপি করুন।
4. প্রজেক্টের root folder-এ Terminal খুলে চালান:

   ```sh
   sh scripts/configure-kv.sh YOUR_EXISTING_32_CHARACTER_KV_ID
   ```

5. তারপর চালান:

   ```sh
   npx wrangler deploy
   ```

## Dashboard থেকে binding যাচাই

Cloudflare Dashboard → Workers & Pages → `rahmahshop` → Settings → Bindings-এ গিয়ে নিশ্চিত করুন:

- Type: **KV Namespace**
- Variable name: **RAHMAH_KV**
- Namespace: উপরের একই existing namespace

Wrangler configuration-এ KV namespace-এর `id` বাধ্যতামূলক। শুধু `binding = "RAHMAH_KV"` লিখলে Worker কোন namespace ব্যবহার করবে তা জানা যায় না।
