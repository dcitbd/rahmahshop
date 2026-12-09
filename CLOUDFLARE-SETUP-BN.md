# Rahmah Shop — Cloudflare Pages সেটআপ (বাংলা)

## সবচেয়ে জরুরি কথা

এই repository-র backend `functions/api/`-এ **Cloudflare Pages Functions** হিসেবে লেখা। এটি Cloudflare Worker entrypoint project নয়। তাই এই repository-তে নিচের জিনিসগুলো ব্যবহার করবেন না:

- Workers Builds-এর `npx wrangler deploy` command
- `worker.js` বা Workers Static Assets-এর `public/` build layout
- পুরোনো `prepare-worker-layout.sh` script
- `wrangler.json`, `wrangler.jsonc` বা `wrangler.toml` configuration file

Cloudflare Pages-এর Git Integration দিয়ে সরাসরি repository deploy হবে। Pages Git deployment-এর জন্য Wrangler configuration file বাধ্যতামূলক নয়। `functions/` ফোল্ডারটি অবশ্যই repository root-এ থাকবে।

## 1. সঠিক Cloudflare project তৈরি/নির্বাচন

1. Cloudflare Dashboard খুলুন: **Workers & Pages**।
2. **Create application → Pages → Connect to Git** নির্বাচন করুন।
3. GitHub repository হিসেবে `dcitbd/rahmahshop` নির্বাচন করুন।
4. Production branch: `main` দিন।
5. Framework preset: `None` নির্বাচন করুন।
6. Root directory: repository root / `/` রাখুন।
7. Build command: ফাঁকা রাখুন। যদি Dashboard কোনো কারণে command চায়, `exit 0` দিন।
8. Build output directory: `.` দিন, কারণ `index.html`, `admin.html`, `css/`, `js/`, `assets/` root-এ আছে।
9. Save and Deploy করুন।

**সতর্কতা:** Dashboard-এ যদি project type হিসেবে Worker দেখায়, অথবা deployment log-এ `Workers Builds` / `npx wrangler deploy` দেখা যায়, তাহলে সেটি এই repository-র জন্য সঠিক deployment path নয়। Pages project খুলুন/তৈরি করুন। একই repository-র সঙ্গে আগে থেকে যুক্ত ভুল Worker-এর automatic Git build trigger আলাদাভাবে disconnect/disable করুন; পুরোনো Worker মুছে ফেলার প্রয়োজন নেই, যতক্ষণ না নিশ্চিত হচ্ছেন সেটি আর কোথাও ব্যবহৃত হচ্ছে না।

## 2. Cloudflare KV namespace binding

এই কোডে KV binding-এর নাম নির্দিষ্ট: **`RAHMAH_KV`**। বড় হাতের অক্ষরসহ হুবহু একই নাম দিতে হবে।

1. Cloudflare Dashboard → **Workers & Pages → KV** থেকে namespace তৈরি করুন, অথবা আগে থেকে ডেটা থাকা namespace নির্বাচন করুন।
2. আপনার **Pages project** খুলুন। Worker project নয়।
3. **Settings → Bindings → Add → KV namespace** নির্বাচন করুন।
4. Variable name: `RAHMAH_KV` দিন।
5. KV namespace হিসেবে সঠিক namespace নির্বাচন করুন।
6. Save করুন এবং Pages project নতুন করে Deploy করুন।

Production এবং Preview deployment—দুটিতে API ব্যবহার করতে হলে সংশ্লিষ্ট দুই environment-এ binding যোগ করুন। Preview-তে production-এর live order data ব্যবহার করতে চান কি না তা বিবেচনা করে namespace নির্বাচন করুন।

## 3. Admin secrets

Pages project → **Settings → Variables and Secrets** → Production environment-এ দুটি Secret যোগ করুন:

- `ADMIN_PASSWORD` — শক্তিশালী Admin password।
- `ADMIN_SESSION_SECRET` — কমপক্ষে 32 অক্ষরের cryptographically random secret।

উদাহরণ secret সরাসরি কপি করবেন না; নিজের নতুন secret তৈরি করুন। Secret GitHub repository-তে লিখবেন না। Preview admin login দরকার হলে Preview environment-এও আলাদা secret দিন। Secret যোগ/পরিবর্তনের পর নতুন deployment দিন।

## 4. Repository-র ফাইল কাঠামো পরিবর্তন করবেন না

বিশেষ করে নিচের ফাইল/ফোল্ডার root-এ রাখতে হবে:

```text
index.html
admin.html
404.html
_headers
assets/
css/
js/
functions/
  _lib/
  api/
    store.js
    admin-data.js
    admin-login.js
    admin-logout.js
    admin-session.js
    orders.js
    order-track.js
```

`functions/`-কে `public/`, `pages-functions-archive/` বা অন্য কোনো ফোল্ডারে সরাবেন না। Cloudflare Pages এই ফোল্ডার থেকেই `/api/...` endpoints তৈরি করে।

## 5. Deploy-এর পর পরীক্ষা

নিজের Pages domain দিয়ে নিচের URL খুলুন:

1. `/` — homepage আসবে।
2. `/admin.html` — Admin login page আসবে।
3. `/api/store` — KV binding ঠিক থাকলে JSON-এ `ok: true` এবং `kvAvailable: true` আসবে। প্রথমবার KV খালি থাকলে `data: null` আসতে পারে; এটি স্বাভাবিক। `503` এবং `KV_NOT_CONFIGURED` এলে Pages project-এর `RAHMAH_KV` binding ঠিক করুন।
4. `/api/admin-session` — লগইন না করা অবস্থায় `authenticated: false` আসা স্বাভাবিক।

Admin login করে প্রোডাক্ট যোগ/এডিট করুন। অন্য browser বা private window-তে homepage খুলে প্রোডাক্ট দেখা যাচ্ছে কি না পরীক্ষা করুন। Admin প্যানেলে sync badge-এ **Cloudflare KV সিঙ্ক চালু** দেখতে হবে।

## 6. আগের browser-এর local data একবার Cloudflare-এ নেওয়া

পুরোনো প্রোডাক্ট/অর্ডার যদি কোনো নির্দিষ্ট browser-এর Local Storage-এ থাকে এবং Cloudflare KV এখনো খালি থাকে, তাহলে প্রথম Admin login সেই browser থেকেই করুন। প্রথম authenticated session-এ ওই browser-এর পুরোনো data KV-তে migrate হবে।

KV-তে আগে থেকেই data থাকলে অন্য browser-এর local data দিয়ে সেটি overwrite হবে না। পুরোনো local data গুরুত্বপূর্ণ হলে migration-এর আগে Admin panel-এর backup export ব্যবহার করে আলাদা backup রাখুন।

## 7. `.json` / Wrangler config সম্পর্কে

এই Pages Git deployment-এর জন্য `.json` বা `.jsonc` Wrangler config দরকার নেই। এই package-এ তাই `wrangler.jsonc` রাখা হয়নি। Admin panel-এর **Export Backup** থেকে পাওয়া `.json` ফাইল শুধু data backup/import-এর জন্য; Cloudflare deployment configuration নয়।

Cloudflare Wrangler নিজস্ব Worker/CLI deployment-এর ক্ষেত্রে JSONC/TOML config সমর্থন করে, কিন্তু এই Pages Git setup-এ সেটি ব্যবহার করার প্রয়োজন নেই।

## Troubleshooting

- **GitHub-এ Workers Builds check fail:** repository এখনও Worker Builds project-এর সঙ্গে যুক্ত থাকতে পারে। Pages project-এর Git integration-এ deploy হচ্ছে কি না নিশ্চিত করুন এবং ভুল Worker-এর auto-build disconnect/disable করুন।
- **`/api/store` 404:** repository root-এ `functions/api/store.js` আছে কি না এবং Cloudflare Pages-এ deploy হয়েছে কি না দেখুন।
- **`KV_NOT_CONFIGURED`:** Pages project → Settings → Bindings-এ `RAHMAH_KV` নামে binding যোগ করে redeploy করুন।
- **Admin login-এ `ADMIN_SECRETS_NOT_CONFIGURED`:** `ADMIN_PASSWORD` ও `ADMIN_SESSION_SECRET` Production secrets হিসেবে যোগ করে redeploy করুন।
- **অন্য browser-এ product দেখা যায় না:** Admin Panel-এ sync badge সবুজ কি না দেখুন; `/api/store`-এর response-এ `kvAvailable: true` এবং নতুন product আছে কি না পরীক্ষা করুন।
- **সাইটের file path নষ্ট:** `index.html`, `admin.html`, `assets/`, `css/`, `js/`-এর relative path অপরিবর্তিত রাখুন।
