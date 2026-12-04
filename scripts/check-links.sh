#!/usr/bin/env bash
# index.html の外部リンク(https://)が開けるかを確認する。
# X と Facebook は、アカウントがなくても正常を返すことがあるので対象外にする。
# 自分のサイト(canonical の URL)も、リンク切れの確認ではないので対象外にする。
# 使い方: bash scripts/check-links.sh
set -euo pipefail

cd "$(dirname "$0")/.."

SKIP='^https://(([a-z0-9-]+\.)?(x\.com|twitter\.com|facebook\.com)|hiromichioono\.github\.io)(/|$)'

urls=$(grep -oE 'href="https://[^"]+"' index.html | sed -E 's/^href="//; s/"$//' | sort -u | grep -vE "$SKIP" || true)

if [ -z "$urls" ]; then
    echo "確認するリンクがありません"
    exit 0
fi

failed=0
while IFS= read -r url; do
    code=$(curl -s -o /dev/null -L --max-time 20 --retry 2 --retry-delay 5 \
        -A 'Mozilla/5.0 (link-check)' -w '%{http_code}' "$url" || true)
    if [[ "$code" =~ ^[23][0-9][0-9]$ ]]; then
        echo "OK   $code $url"
    else
        echo "NG   $code $url"
        failed=1
    fi
done <<< "$urls"

if [ "$failed" -ne 0 ]; then
    echo "リンク切れの可能性があります"
    exit 1
fi
echo "すべてのリンクが開けました"
