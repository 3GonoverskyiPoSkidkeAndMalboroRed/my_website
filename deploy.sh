#!/usr/bin/env bash
set -euo pipefail

docker build --platform linux/amd64 -t my-website:prod .
docker save -o my-website-prod.tar my-website:prod
scp my-website-prod.tar landvps:~/my_website
