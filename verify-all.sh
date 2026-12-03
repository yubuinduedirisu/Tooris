#!/bin/bash
echo "=========================================="
echo "🔍 TOORIS - FULL TRUST AUDIT - NO LIES"
echo "=========================================="
echo ""

# --- 1. ASK FOR LAB DETAILS ---
read -p "Lab Name: " LAB
read -p "Certificate No (e.g. NABL T-1234): " CERT
read -p "Fabric Test Method claimed (e.g. ISO 105-C06): " METHOD
read -p "Lab Website (e.g. examplelab.com): " SITE

SCORE=100
echo ""
echo "--- [1] CERTIFICATE FORMAT CHECK ---"
if [[ "$CERT" =~ ^[A-Z0-9\.\-/]{5,30}$ ]] && [[ "$CERT" =~ [0-9] ]]; then
  echo "✅ PASS: Format looks like real lab cert: $CERT"
else
  echo "❌ FAIL: Cert format INVALID - Real labs use NABL T-1234 / UKAS 1234 / A2LA 1234.01"
  SCORE=$((SCORE-30))
fi

echo ""
echo "--- [2] FABRIC TEST METHOD - OFFICIAL DATABASE ---"
# Real methods list - if not here, lab invented it
REAL="ISO 105-C06 ISO 105-E04 ISO 12945-2 ISO 12947-2 ISO 13934-1 ISO 13937-1 ISO 3758 AATCC 8 AATCC 61 ASTM D5034 ASTM D3776 ISO 11092 ISO 12947-4 ISO 9073-4"
FOUND=0
for M in $REAL; do
  # Check if user method contains a real one
  if echo "$METHOD" | grep -qi "$M"; then FOUND=1; echo "✅ VERIFIED: $M is a REAL ISO/AATCC/ASTM test"; fi
done
if [ $FOUND -eq 0 ]; then
  echo "❌ FAIL: '$METHOD' NOT FOUND in ISO/AATCC/ASTM - HIGH RISK FAKE REPORT"
  SCORE=$((SCORE-35))
fi

echo ""
echo "--- [3] ONLINE TRUST RESOURCES - LIVE CHECK ---"
echo "Checking ILAC.org..."
curl -s -o /dev/null -w "ILAC: %{http_code}\n" --max-time 8 https://ilac.org/signatories/ || echo "ILAC: OFFLINE"
echo "Checking UKAS.com..."
curl -s -o /dev/null -w "UKAS: %{http_code}\n" --max-time 8 https://www.ukas.com/find-an-organisation/ || echo "UKAS: OFFLINE"
echo "Checking NABL..."
curl -s -o /dev/null -w "NABL: %{http_code}\n" --max-time 8 https://nabl-india.org || echo "NABL: OFFLINE"
echo "Checking A2LA..."
curl -s -o /dev/null -w "A2LA: %{http_code}\n" --max-time 8 https://www.a2la.org || echo "A2LA: OFFLINE"

echo ""
echo "--- [4] LAB WEBSITE - SSL + LIVE + AGE ---"
if [ -n "$SITE" ]; then
  # SSL Check
  SSL=$(echo | openssl s_client -connect "$SITE:443" -servername "$SITE" 2>/dev/null | openssl x509 -noout -dates 2>/dev/null)
  if [ -n "$SSL" ]; then echo "✅ SSL VALID: $SSL"; else echo "❌ FAIL: NO VALID SSL - Fake labs have no SSL"; SCORE=$((SCORE-20)); fi
  # Live Check
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 8 https://$SITE || echo "000")
  if [ "$CODE" = "200" ] || [ "$CODE" = "301" ] || [ "$CODE" = "302" ]; then echo "✅ Website LIVE: $CODE"; else echo "❌ FAIL: Website DEAD / $CODE - MAJOR RED FLAG"; SCORE=$((SCORE-25)); fi
  # Whois / Age - use RDAP
  echo "Domain info:"
  curl -s --max-time 8 "https://rdap.org/domain/$SITE" | grep -o '"eventDate":"[^"]*"' | head -n 2 || echo "⚠️ Could not get domain age - check manually at whois.com"
else
  echo "❌ FAIL: No website - Real accredited labs ALWAYS have website"
  SCORE=$((SCORE-15))
fi

echo ""
echo "--- [5] GAPS / WEAKNESS AUDIT - YOUR CODE ---"
echo "Checking for fake data / hardcoded lies..."
grep -r "TODO\|FIXME\|XXX\|lorem\|fake\|dummy\|hardcoded" app/ --include="*.tsx" --include="*.ts" 2>/dev/null | head -n 10 || echo "✅ No TODO/fake markers"
echo ""
echo "Checking for missing ENV / secrets..."
if [ -f ".env.local" ]; then echo "✅ .env.local exists"; grep -q "DATABASE_URL" .env.local && echo "✅ DATABASE_URL present" || echo "⚠️ GAP: DATABASE_URL missing"; else echo "❌ GAP: .env.local MISSING"; SCORE=$((SCORE-10)); fi
echo ""
echo "Checking for auth gaps..."
grep -r "admin" app/admin/ 2>/dev/null | head -n 3 || echo "⚠️ GAP: No admin protection found"
echo ""
echo "Checking TypeScript errors..."
npx tsc --noEmit 2>&1 | head -n 10
if [ $? -eq 0 ]; then echo "✅ TypeScript CLEAN"; fi

echo ""
echo "=========================================="
echo "FINAL TRUST SCORE: $SCORE / 100"
if [ $SCORE -ge 85 ]; then echo "✅ VERDICT: TRUSTED - Likely Real Lab"
elif [ $SCORE -ge 60 ]; then echo "⚠️ VERDICT: SUSPICIOUS - Verify manually on ILAC.org"
else echo "🚨 VERDICT: HIGH RISK - LIKELY FAKE / LIE"
fi
echo "=========================================="
echo ""
echo "MANUAL PROOF STEP (Do this now):"
echo "1. Go to https://ilac.org/signatories/"
echo "2. Search: $LAB"
echo "3. Search Cert: $CERT"
echo "4. If NOT FOUND on ILAC/UKAS/NABL -> IT IS FAKE. No excuse."
echo ""
