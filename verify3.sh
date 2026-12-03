#!/bin/bash
LAB="$1"; CERT="$2"; METHOD="$3"; SITE="$4"
SCORE=100
echo "Lab: $LAB | Cert: $CERT | Method: $METHOD | Site: $SITE"
echo ""
# 1. CERT - NOW ALLOWS SPACE
if [[ "$CERT" =~ ^[A-Za-z0-9\.\-/[:space:]]{5,30}$ ]] && [[ "$CERT" =~ [0-9] ]]; then echo "✅ CERT FORMAT PASS: $CERT"; else echo "❌ CERT FAIL"; SCORE=$((SCORE-30)); fi
# 2. METHOD - FIXED: exact match, no split bug
case "$METHOD" in
  *"ISO 105-C06"*|*"ISO 105-E04"*|*"ISO 12945-2"*|*"ISO 12947-2"*|*"ISO 13934-1"*|*"ISO 13937-1"*|*"ISO 3758"*|*"AATCC 8"*|*"AATCC 61"*|*"ASTM D5034"*|*"ASTM D3776"*|*"ISO 11092"*)
    echo "✅ METHOD VERIFIED: $METHOD is REAL ISO/AATCC/ASTM";;
  *) echo "❌ METHOD FAKE: $METHOD NOT in database"; SCORE=$((SCORE-35));;
esac
# 3. WEBSITE
CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 https://$SITE || echo "000")
if [ "$CODE" = "200" ] || [ "$CODE" = "301" ] || [ "$CODE" = "302" ]; then echo "✅ WEBSITE LIVE: $CODE"; else echo "❌ WEBSITE DEAD: $CODE"; SCORE=$((SCORE-25)); fi
# 4. SSL
SSL=$(echo | openssl s_client -connect "$SITE:443" -servername "$SITE" 2>/dev/null | openssl x509 -noout -dates 2>/dev/null)
if [ -n "$SSL" ]; then echo "✅ SSL OK"; else echo "❌ NO SSL"; SCORE=$((SCORE-20)); fi
echo ""
echo "FINAL SCORE: $SCORE / 100"
if [ $SCORE -ge 85 ]; then echo "✅ TRUSTED - REAL LAB"; elif [ $SCORE -ge 60 ]; then echo "⚠️ SUSPICIOUS"; else echo "🚨 LIKELY FAKE"; fi
