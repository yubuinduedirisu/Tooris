#!/bin/bash
set -e
echo "========== TOORIS ALL-IN-ONE START =========="
TS=$(date +%Y%m%d-%H%M%S)
mkdir -p audit_reports/part1_$TS backups
echo "=== [1/6] BACKUP ==="
cp app/admin/security/page.tsx backups/security-$TS.tsx 2>/dev/null || echo "no security file to backup"
cp -r app audit_reports/part1_$TS/app-backup 2>/dev/null || true
echo "Backup OK"

echo "=== [2/6] INSPECT ==="
ls -R app | head -n 100 > audit_reports/part1_$TS/01_REPOSITORY.txt
cat package.json > audit_reports/part1_$TS/02_PACKAGE.txt
cat prisma/schema.prisma 2>/dev/null > audit_reports/part1_$TS/03_SCHEMA.txt || cat prisma/*.prisma > audit_reports/part1_$TS/03_SCHEMA.txt
cat .env.example 2>/dev/null > audit_reports/part1_$TS/04_ENV.txt || echo "no .env.example" > audit_reports/part1_$TS/04_ENV.txt
echo "Inspect OK"

echo "=== [3/6] FIX SECURITY AUTH - ONE LOGIC ==="
python3 << 'PY'
import pathlib, re
p = pathlib.Path("app/admin/security/page.tsx")
if p.exists():
    t = p.read_text()
    t = t.replace('import { getServerSession } from "next-auth";', '')
    t = t.replace("import { getServerSession } from 'next-auth';", '')
    t = t.replace('import { authOptions } from "@/lib/auth";', 'import { getCurrentUser, isSecurity } from "@/lib/auth";')
    t = t.replace("import { authOptions } from '@/lib/auth';", "import { getCurrentUser, isSecurity } from '@/lib/auth';")
    t = re.sub(r'const\s+s\s*=\s*await\s+getServerSession\(authOptions\);', 'const user = getCurrentUser();\n  if (!user || !isSecurity(user.role)) { redirect("/"); }', t)
    t = re.sub(r'const\s+session\s*=\s*await\s+getServerSession\(authOptions\);', 'const user = getCurrentUser();\n  if (!user || !isSecurity(user.role)) { redirect("/"); }', t)
    if "getServerSession" in t or "authOptions" in t:
        print("FIX BLOCKED - still has NextAuth, NOT saving")
    else:
        t = re.sub(r'\n{3,}', '\n\n', t)
        p.write_text(t)
        print("FIX APPLIED OK")
else:
    print("No security page found")
PY

echo "=== [4/6] VERIFY NO NEXTAUTH ==="
if grep -q "next-auth\|getServerSession\|authOptions" app/admin/security/page.tsx; then echo "VERIFY: FAIL - NextAuth still there"; else echo "VERIFY: PASS - NextAuth removed"; fi
sed -n '1,15p' app/admin/security/page.tsx

echo "=== [5/6] BUILD TEST ==="
npm run build 2>&1 | tee audit_reports/part1_$TS/07_BUILD.txt
echo "BUILD EXIT CODE: $?"

echo "=== [6/6] SUMMARY ==="
echo "PART ONE STATUS:" > audit_reports/part1_$TS/00_SUMMARY.txt
if grep -q "next-auth" app/admin/security/page.tsx; then echo "SECURITY FIX: FAILED" >> audit_reports/part1_$TS/00_SUMMARY.txt; else echo "SECURITY FIX: PASS" >> audit_reports/part1_$TS/00_SUMMARY.txt; fi
ls -lh audit_reports/part1_$TS/
cat audit_reports/part1_$TS/00_SUMMARY.txt
echo "========== TOORIS ALL-IN-ONE DONE =========="
