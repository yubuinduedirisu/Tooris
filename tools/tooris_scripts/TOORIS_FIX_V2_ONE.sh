#!/bin/bash
echo "========== TOORIS FIX V2 - ONE LOGIC =========="
cp app/admin/security/page.tsx backups/security-before-v2-$(date +%Y%m%d-%H%M%S).tsx
echo "Backup OK"

python3 << 'PY'
import pathlib
p = pathlib.Path("app/admin/security/page.tsx")
t = p.read_text()
print("--- BEFORE ---")
print("\n".join(t.splitlines()[:12]))

# Fix ALL leftover 's' -> 'user'
# Old NextAuth shape: s.user.email
# New cookie shape: user.email
t = t.replace("s?.user?.email", "user?.email")
t = t.replace("s.user.email", "user.email")
t = t.replace("s?.user", "user")
t = t.replace("!s", "!user")

# Remove duplicate login check if both exist - keep only one clean check
# After fix, lines will be:
# if (!user || !isSecurity(user.role)) redirect("/")
# if (!user?.email) redirect("/login")
# That is OK, keep both

p.write_text(t)
print("--- AFTER ---")
print("\n".join(t.splitlines()[:12]))

if "s?.user" in t or "s.user" in t or "Cannot find name 's'" in t:
    print("STILL HAS s - STOP")
    raise SystemExit(1)
print("FIX V2 APPLIED OK")
PY

echo "=== VERIFY NO 's.' LEFT ==="
grep -n "s\.user\|s?\.user" app/admin/security/page.tsx || echo "PASS: No s.user left"

echo "=== BUILD - REAL EXIT CODE ==="
npm run build > /tmp/build.log 2>&1
CODE=$?
cat /tmp/build.log | tail -n 30
echo "REAL BUILD EXIT CODE: $CODE"
if [ $CODE -eq 0 ]; then echo "TOORIS GATE: PASS - BUILD 0"; else echo "TOORIS GATE: FAIL - SEE LOG ABOVE"; fi
