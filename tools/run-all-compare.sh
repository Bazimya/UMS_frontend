#!/bin/bash
# needs UMS_STAFF_USER/UMS_STAFF_PASS and UMS_FAMILY_USER/UMS_FAMILY_PASS in the environment
# runs the DOM parity check for every route of every controller (admin user for staff controllers, a Family user for Family)
cd "$(dirname "$0")"
OUT=${OUT:-/tmp/ums-compare}; mkdir -p "$OUT"
for c in umudugudu akagari isibo imibereho iterambere umutekano; do
  CONC=4 node compare.mjs "$UMS_STAFF_USER" "$UMS_STAFF_PASS" $(node -e "console.log(require('./paths.json').$c.join(' '))") > $OUT/cmp_$c.txt 2>&1
  echo "$c: $(tail -1 $OUT/cmp_$c.txt)"
done
CONC=4 node compare.mjs "$UMS_FAMILY_USER" "$UMS_FAMILY_PASS" / $(node -e "console.log(require('./paths.json').family.join(' '))") > $OUT/cmp_family.txt 2>&1
echo "family: $(tail -1 $OUT/cmp_family.txt)"
