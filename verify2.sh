#!/bin/bash
LAB="$1"; CERT="$2"; METHOD="$3"; SITE="$4"
SCORE=100
echo "Lab: $LAB | Cert: $CERT | Method: $METHOD | Site: $SITE"
echo ""
if [[ "$CERT" =~ ^[A-Z0-9\.\-/]{5,30}$ ]] && [[ "$CERT" =~ [0-9] ]]; then echo "✅ CERT FORMAT PASS"; else echo "❌ CERT FAIL"; SCORE=$((SCORE-30)); fi
REAL="ISO 105-C06 ISO 105-E04 ISO 12945-2 ISO 12947-2 ISO 13934-1 ISO 13937-1 ISO 3758 AATCC 8 AATCC 61 ASTM D5034 ASTM D3776 ISO 11092"
FOUND=0
for M in $REAL; do if echo "$METHOD" | grep -qi "$M"; then echo "✅ METHOD VERIFIED: $M is REAL"; FOUND=1; fi; done
if [ $FOUND -eq 0 ]; then echo "❌ METHOD FAKE: $METHOD NOT in ISO/AATCC/ASTM"; SCORE=$((SCORE-35)); fi
CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 https://$SITE || echo "000")
if [ "$CODE" = "200" ] || [ "$CODE" = "301" ] || [ "$CODE" = "302" ]; then echo "✅ WEBSITE LIVE: $CODE"; else echo "❌ WEBSITE DEAD: $CODE"; SCORE=$((SCORE-25)); fi
SSL=$(echo | openssl s_client -connect "$SITE:443" -servername "$SITE" 2>/dev/null | openssl x509 -noout -dates 2>/dev/null)
if [ -n "$SSL" ]; then echo "✅ SSL OK: $SSL"; else echo "❌ NO SSL"; SCORE=$((SCORE-20)); fi
echo ""
echo "FINAL SCORE: $SCORE / 100"
if [ $SCORE -ge 85 ]; then echo "✅ TRUSTED"; elif [ $SCORE -ge 60 ]; then echo "⚠️ SUSPICIOUS"; else echo "🚨 LIKELY FAKE"; fi
