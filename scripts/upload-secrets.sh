#!/bin/sh
set -eu

# GitHub's browser upload picker can omit hidden dotfiles such as .env.
# Prefer the visible dotenv-formatted file; fall back to the conventional .env.
if [ -f "./rahmahshop.env" ]; then
  ENV_FILE="./rahmahshop.env"
elif [ -f "./.env" ]; then
  ENV_FILE="./.env"
else
  echo "ERROR: rahmahshop.env (or .env) is missing from the repository root."
  echo "Upload the visible rahmahshop.env file beside wrangler.toml."
  exit 1
fi

for key in ADMIN_PASSWORD_1 ADMIN_PASSWORD_2 ADMIN_SESSION_SECRET; do
  if ! grep -Eq "^${key}=.+$" "$ENV_FILE"; then
    echo "ERROR: $ENV_FILE is missing a non-empty ${key} entry."
    exit 1
  fi
done

# Wrangler reads dotenv KEY=VALUE format. Worker name comes from wrangler.toml.
echo "Uploading required Worker Secrets from ${ENV_FILE}."
npx wrangler versions secret bulk "$ENV_FILE"
