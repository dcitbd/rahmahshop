#!/bin/sh
# Attach the EXISTING Rahmah Shop KV namespace ID to wrangler.toml.
# This script never creates or replaces a namespace and therefore cannot move/delete stored data.
set -eu

KV_ID="${1:-}"
if [ -z "$KV_ID" ]; then
  printf '%s' 'Existing RAHMAH_KV namespace ID দিন: '
  IFS= read -r KV_ID
fi

if ! printf '%s' "$KV_ID" | grep -Eq '^[A-Fa-f0-9]{32}$'; then
  echo 'ভুল KV namespace ID: Cloudflare KV ID ৩২ অক্ষরের hexadecimal ID হতে হবে।' >&2
  exit 1
fi

python3 - "$KV_ID" <<'PY'
from pathlib import Path
import re, sys
kv_id = sys.argv[1]
p = Path('wrangler.toml')
text = p.read_text()
pattern = re.compile(r'(\[\[kv_namespaces\]\]\s*\n\s*binding\s*=\s*"RAHMAH_KV"\s*\n)(?:\s*id\s*=\s*"[^"]*"\s*\n)?', re.M)
replacement = f'[[kv_namespaces]]\nbinding = "RAHMAH_KV"\nid = "{kv_id}"\n'
if pattern.search(text):
    text = pattern.sub(replacement, text, count=1)
else:
    text = text.rstrip() + '\n\n' + replacement
p.write_text(text)
print('wrangler.toml-এ RAHMAH_KV binding ID সেট করা হয়েছে।')
PY
