#!/bin/sh
set -eu

if [ ! -f ".env" ]; then
  echo "ERROR: .env is missing from the repository root. Add the .env file beside wrangler.toml."
  exit 1
fi

for key in ADMIN_PASSWORD_1 ADMIN_PASSWORD_2 ADMIN_SESSION_SECRET; do
  if ! grep -Eq "^${key}=.+$" .env; then
    echo "ERROR: .env is missing a non-empty ${key} entry."
    exit 1
  fi
done

# No --name override: Wrangler uses the connected Worker name from wrangler.toml / Workers Builds.
npx wrangler versions secret bulk .env
