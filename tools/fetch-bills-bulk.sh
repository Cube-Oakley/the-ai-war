#!/usr/bin/env bash
# Downloads the CRS Bill Status bulk files for the 119th Congress from govinfo
# and unpacks them into bulk-data/bills-119/<type>/. Each chamber/type is one
# small zip; together about 20,000 measures.
#
# Bill Status is the machine-readable record behind congress.gov: titles,
# policy area, subjects, sponsor, cosponsors, actions and the recorded votes
# taken on the measure.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p bulk-data/bills-119

for t in hr s hres sres hjres sjres hconres sconres; do
  zip="bulk-data/billstatus-119-$t.zip"
  [ -f "$zip" ] || curl -fsSL -o "$zip" "https://www.govinfo.gov/bulkdata/BILLSTATUS/119/$t/BILLSTATUS-119-$t.zip"
  mkdir -p "bulk-data/bills-119/$t"
  [ -n "$(ls -A "bulk-data/bills-119/$t")" ] || unzip -oq "$zip" -d "bulk-data/bills-119/$t"
  echo "$t: $(ls "bulk-data/bills-119/$t" | wc -l) measures"
done

# Roll-call files are fetched on demand by tools/build-ai-bills.mjs and cached
# in data/congress/cache/votes/.
echo "done — now run: node tools/build-ai-bills.mjs && node tools/build-congress.mjs"
