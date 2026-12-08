#!/usr/bin/env bash
# Pulls the introduced text of every AI measure out of the govinfo BILLS bulk
# zips, so the bills can be read and graded on the access axis.
#
# One XML per version; the build only needs the introduced version (ih/is), and
# falls back to a later one when a measure has none. Writes to bulk-data/bills-text/.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p bulk-data/bills-text

for p in 119/1/hr 119/1/hres 119/1/hjres 119/1/hconres 119/1/s 119/1/sres 119/1/sjres 119/1/sconres \
         119/2/hr 119/2/hres 119/2/hjres 119/2/hconres 119/2/s 119/2/sres 119/2/sjres 119/2/sconres; do
  s=${p%/*}
  t=${p##*/}
  zip="bulk-data/BILLS-${s//\//-}-$t.zip"
  [ -f "$zip" ] || curl -fsSL -o "$zip" "https://www.govinfo.gov/bulkdata/BILLS/$p/BILLS-${s//\//-}-$t.zip"
done

# Bill ids as they appear in filenames: hr2385, s146, hres286, ...
pattern=$(cut -f1 data/congress/ai-bills.tsv | tail -n +2 | sed -E 's/^([A-Z]+)([0-9]+)$/\L\1\2/' | paste -sd'|')
for zip in bulk-data/BILLS-119-*.zip; do
  unzip -Z1 "$zip" | grep -E "BILLS-119($pattern)(ih|is|eh|es|rh|rs|rfs|enr)\.xml$" > /tmp/want-bills.txt || true
  [ -s /tmp/want-bills.txt ] && unzip -o -q -j "$zip" $(paste -sd' ' /tmp/want-bills.txt) -d bulk-data/bills-text
done
rm -f /tmp/want-bills.txt
echo "$(ls bulk-data/bills-text | wc -l) bill text files in bulk-data/bills-text"
