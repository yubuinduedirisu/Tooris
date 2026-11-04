#!/bin/bash
echo "========== TOORIS FIX V4 - ONE LOGIC =========="
cp -r app backups/app-before-v4-$(date +%Y%m%d-%H%M%S)
echo "Backup OK"

python3 << 'PY'
import pathlib, re, glob

fixed=[]
for f in glob.glob("app/**/*.tsx", recursive=True):
    p = pathlib.Path(f)
    t = p.read_text(errors="ignore")
    orig = t
    # Fix ONLY inside JSX text: <p> ... </p>, <h1>...</h1>, <h2>...</h2>, <div>...</div>, <span>...</span>, <li>...</li>
    # We split by tags, escape > and >= and -> ONLY in text parts, not in code
    def fix_text(m):
        tag_open = m.group(1)
        text = m.group(2)
        tag_close = m.group(3)
        # Inside text, escape bare > and >= and ->
        # Do NOT touch { ... } code blocks - leave them
        # Simple safe replacements for text content:
        text = text.replace(" >= ", " &gt;= ")
        text = text.replace(">=", "&gt;=")
        text = text.replace(" -> ", " \u2192 ")
        text = text.replace("->", "\u2192")
        # Bare > that is not part of a tag: e.g. "a > b" -> "a &gt; b" - only if not inside {}
        # We skip this generic one to avoid breaking code, the >= fix above covers the reported error
        return f"{tag_open}{text}{tag_close}"

    # Apply to <p>...</p> blocks (multiline safe)
    t = re.sub(r'(<p[^>]*>)([^<\{]*?)(</p>)', fix_text, t)
    t = re.sub(r'(<h2[^>]*>)([^<\{]*?)(</h2>)', fix_text, t)
    t = re.sub(r'(<h1[^>]*>)([^<\{]*?)(</h1>)', fix_text, t)
    t = re.sub(r'(<li[^>]*>)([^<\{]*?)(</li>)', fix_text, t)
    t = re.sub(r'(<span[^>]*>)([^<\{]*?)(</span>)', fix_text, t)

    if t != orig:
        p.write_text(t)
        fixed.append(f)
        print(f"FIXED: {f}")

print(f"Total fixed: {len(fixed)}")
# Show compliance file line 9 now
pf = pathlib.Path("app/compliance/page.tsx")
if pf.exists():
    lines = pf.read_text().splitlines()
    print("--- compliance/page.tsx line 9 NOW ---")
    for i, l in enumerate(lines[6:11], start=7):
        print(f"{i}: {l[:200]}")
PY

echo "=== BUILD - REAL EXIT CODE ==="
npm run build > /tmp/build.log 2>&1
CODE=$?
cat /tmp/build.log | tail -n 40
echo "REAL BUILD EXIT CODE: $CODE"
if [ $CODE -eq 0 ]; then echo "TOORIS GATE: PASS - BUILD 0"; else echo "TOORIS GATE: FAIL - SEND ME THE NEXT ERROR LINE"; fi
