#!/bin/bash
echo "========== TOORIS FIX V3 - ONE LOGIC =========="
mkdir -p backups
cp -r app backups/app-before-v3-$(date +%Y%m%d-%H%M%S)
echo "Backup OK"

echo "=== FIND ALL CORRUPTED FILES ==="
grep -rn "catch.*app/" app/ --include="*.ts" --include="*.tsx" || echo "No more catch+app/ found after fix check"

python3 << 'PY'
import pathlib, re, glob
fixed=[]
for f in glob.glob("app/**/*.ts", recursive=True) + glob.glob("app/**/*.tsx", recursive=True):
    p = pathlib.Path(f)
    t = p.read_text(errors="ignore")
    orig = t
    # Pattern 1: .catch(()=> (app/.../route.ts))
    t = re.sub(r'\.catch\(\(\)\s*=>\s*\(app/[^)]+\)\)', '.catch(()=>({}))', t)
    # Pattern 2: .catch(()=> (app/...)) any file
    t = re.sub(r'\.catch\(\(\)\s*=>\s*\(app/[^)]+\)', '.catch(()=>({}))', t)
    # Pattern 3: bare (app/...) leftover
    t = re.sub(r'\(app/[a-zA-Z0-9/_\-\.]+\.ts\)', '({})', t)
    # Pattern 4: .catch(()=>app/...) without parens
    t = re.sub(r'\.catch\(\(\)\s*=>\s*app/[^\s\)\,]+', '.catch(()=>({}))', t)
    if t != orig:
        p.write_text(t)
        fixed.append(f)
        print(f"FIXED: {f}")

print(f"Total fixed: {len(fixed)}")
# Show the fixed file
import pathlib as pl
pf = pl.Path("app/api/accessibility/profile/route.ts")
if pf.exists():
    print("--- accessibility/profile/route.ts NOW ---")
    print(pf.read_text()[:1000])
PY

echo "=== VERIFY NO CORRUPTION LEFT ==="
grep -rn "catch.*app/" app/ --include="*.ts" --include="*.tsx" || echo "PASS: No corrupted catch left"

echo "=== BUILD - REAL EXIT CODE ==="
npm run build > /tmp/build.log 2>&1
CODE=$?
cat /tmp/build.log | tail -n 40
echo "REAL BUILD EXIT CODE: $CODE"
if [ $CODE -eq 0 ]; then echo "TOORIS GATE: PASS - BUILD 0"; else echo "TOORIS GATE: FAIL - SEND ME THE NEXT ERROR LINE"; fi
