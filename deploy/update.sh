#!/usr/bin/env bash
set -Eeuo pipefail

# Run in the dedicated checkout, with .env and .env.docker configured locally.
cd "$(dirname "${BASH_SOURCE[0]}")/.."
exec 9>/var/lock/sopetran-stereo-deploy.lock
flock -w 900 9 || { echo 'Otro despliegue no termino en 15 min.' >&2; exit 1; }

[[ -f .env && -f .env.docker ]] || { echo 'Faltan .env o .env.docker.' >&2; exit 1; }
[[ $(git branch --show-current) == main ]] || { echo 'El checkout debe estar en main.' >&2; exit 1; }
[[ -z $(git status --porcelain --untracked-files=no) ]] || { echo 'Hay cambios locales; se cancela el despliegue.' >&2; exit 1; }

git fetch --quiet origin main
git merge --ff-only origin/main
revision=$(git rev-parse HEAD)
config_hash=$(cat .env .env.docker | sha256sum | cut -d " " -f 1)
deployment_id="$revision $config_hash"
state_dir=/var/lib/sopetran-stereo
state_file="$state_dir/deployed-revision"
if [[ -f "$state_file" ]] && [[ $(cat "$state_file") == "$deployment_id" ]]; then
  echo 'El sitio ya está actualizado.'
  exit 0
fi

docker compose config --quiet
docker compose build sopetran-web
if grep -Eq '^DATABASE_URL=.+' .env.docker; then
  docker compose run --rm --no-deps sopetran-web node scripts/init-db.mjs
else
  echo 'Sin DATABASE_URL: desplegando vista previa sin administración.'
fi
docker compose up -d --no-deps sopetran-web
mkdir -p "$state_dir"
printf '%s\n' "$deployment_id" > "$state_file.tmp"
mv "$state_file.tmp" "$state_file"
echo "Desplegada la revisión $revision"
