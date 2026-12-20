#!/usr/bin/env bash
# Собирает проект и упаковывает dist/ в release/site.zip для загрузки на хостинг.
# Архив распаковывается в корень сайта (обычно public_html) или, при BASE_PATH=/buyer/,
# в подпапку buyer внутри него.
set -euo pipefail

cd "$(dirname "$0")/.."
npm run build

rm -rf release && mkdir -p release
(cd dist && zip -qr ../release/site.zip . -x '.DS_Store')

echo "Готово: release/site.zip ($(du -h release/site.zip | cut -f1))"
