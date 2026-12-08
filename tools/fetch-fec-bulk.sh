#!/usr/bin/env bash
# Fetches the FEC 2026-cycle bulk files this project reads, into bulk-data/,
# and rebuilds the OpenAI employer extract. Safe to re-run: existing files are kept.
#
#   bulk-data/cm.txt, ccl.txt, cn.txt   committee master, candidate links, candidates
#   bulk-data/itpas2.txt                committee transactions (Schedule B)
#   data/congress/cache/itcont-openai-2026.txt  individual receipts with an OpenAI employer
#
# Source: https://www.fec.gov/data/browse-data/?tab=bulk-data (2026 cycle, file of 29 Nov 2026)
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p bulk-data data/congress/cache

for f in indiv26 cm26 ccl26 cn26 pas226; do
  [ -f "bulk-data/$f.zip" ] || curl -sSL -o "bulk-data/$f.zip" "https://www.fec.gov/files/bulk-downloads/2026/$f.zip"
done

for pair in cm26:cm.txt ccl26:ccl.txt cn26:cn.txt pas226:itpas2.txt; do
  zip=${pair%%:*}.zip; txt=${pair##*:}
  [ -f "bulk-data/$txt" ] || unzip -oq "bulk-data/$zip" -d bulk-data
done

# indiv26.zip holds 7.3 GB of itcont.txt; stream it and keep only the OpenAI rows.
if [ ! -f data/congress/cache/itcont-openai-2026.txt ]; then
  unzip -p bulk-data/indiv26.zip itcont.txt | LC_ALL=C awk -F'|' 'tolower($12) ~ /openai/' \
    > data/congress/cache/itcont-openai-2026.txt
fi

node tools/build-fec-committees.mjs
wc -l data/congress/cache/itcont-openai-2026.txt bulk-data/itpas2.txt
