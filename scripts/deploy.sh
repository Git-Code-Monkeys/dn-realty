#!/bin/sh
# Builds and starts the site on the VPS. Run again after each git pull.
set -e
cd "$(dirname "$0")/.."

docker compose up -d --wait db
docker build --network host --secret id=env,src=.env -t dn-realty:latest .
docker compose up -d
docker image prune -f
