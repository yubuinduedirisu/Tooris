#!/bin/bash
set -u
ROOT="/workspaces/Tooris"
cd "$ROOT" || exit 1
DATE=$(date +%Y%m%d_%H%M%S)
OUT="$ROOT/audit_reports/part1_$DATE"
BACKUP="$ROOT/.tooris-backups/part1_$DATE"
mkdir -p "$OUT" "$BACKUP"
echo "===== TOORIS PART ONE - FOUNDATION =====" | tee "$OUT/00_SUMMARY.txt"
echo "Date: $DATE" | tee -a "$OUT/00_SUMMARY.txt"
echo "Root: $ROOT" | tee -a "$OUT/00_SUMMARY.txt"
echo "" | tee -a "$OUT/00_SUMMARY.txt"

# LAW 7 - BACKUP FIRST - No destructive action before backup
echo "[LAW 7] Backup first..." | tee -a "$OUT/00_SUMMARY.txt"
cp -a package.json "$BACKUP/" 2>/dev/null || echo "NO package.json to backup" >> "$OUT/00_SUMMARY.txt"
cp -a prisma "$BACKUP/" 2>/dev/null || echo "NO prisma folder" >> "$OUT/00_SUMMARY.txt"
cp -a .env.example "$BACKUP/" 2>/dev/null || echo "NO .env.example" >> "$OUT/00_SUMMARY.txt"
echo "BACKUP: $BACKUP" | tee -a "$OUT/00_SUMMARY.txt"

# A1 - REPOSITORY INTEGRITY - LAW 1,5 INSPECT BEFORE MODIFYING
echo "" | tee -a "$OUT/00_SUMMARY.txt"
echo "=== A1 REPOSITORY INTEGRITY ===" | tee -a "$OUT/00_SUMMARY.txt"
{
echo "--- GIT STATUS ---"
git status --short || echo "GIT FAILED"
echo ""
echo "--- GIT BRANCH ---"
git branch --show-current || echo "NO BRANCH"
echo ""
echo "--- TOP LEVEL FILES ---"
ls -la
echo ""
echo "--- ALL FILES (no node_modules, no .git, no .next) ---"
find . -maxdepth 4 -type f -not -path './node_modules/*' -not -path './.git/*' -not -path './.next/*' -not -path './.tooris-backups/*' | sort
echo ""
echo "--- DUPLICATE CHECK: prisma.ts ---"
find . -name "prisma.ts" -not -path './node_modules/*' -not -path './.git/*'
echo ""
echo "--- DUPLICATE CHECK: schema.prisma ---"
find . -name "schema.prisma*" -not -path './node_modules/*' -not -path './.git/*'
echo ""
echo "--- DUPLICATE CHECK: layout.tsx ---"
find . -name "layout.tsx" -not -path './node_modules/*' -not -path './.git/*'
echo ""
echo "--- DUPLICATE CHECK: page.tsx count ---"
find . -name "page.tsx" -not -path './node_modules/*' -not -path './.git/*' | wc -l
} > "$OUT/01_REPOSITORY.txt" 2>&1
cat "$OUT/01_REPOSITORY.txt"

# A2 - APPLICATION FOUNDATION
echo "" | tee -a "$OUT/00_SUMMARY.txt"
echo "=== A2 APPLICATION FOUNDATION ===" | tee -a "$OUT/00_SUMMARY.txt"
{
echo "--- package.json versions (LAW 1 - read file, no require) ---"
cat package.json 2>/dev/null || echo "MISSING package.json"
echo ""
echo "--- Next.js / React / TS check ---"
grep -E '"next"|"react"|"typescript"|"tailwindcss"' package.json 2>/dev/null || echo "NOT FOUND IN package.json"
echo ""
echo "--- App Router check ---"
ls -la app/ 2>/dev/null || echo "NO app/ folder"
ls -la app/layout.tsx app/page.tsx 2>/dev/null || echo "MISSING app/layout or app/page"
echo ""
echo "--- Loading / Error handling ---"
find app -name "loading.tsx" -o -name "error.tsx" -o -name "not-found.tsx" 2>/dev/null
echo ""
echo "--- Components ---"
ls -la components/ src/components/ 2>/dev/null || echo "NO components folder found"
} > "$OUT/02_APP_FOUNDATION.txt" 2>&1
cat "$OUT/02_APP_FOUNDATION.txt"

# A3 - DEPENDENCIES AND ENVIRONMENT - LAW 1 NO ASSUMPTION
echo "" | tee -a "$OUT/00_SUMMARY.txt"
echo "=== A3 DEPENDENCIES ===" | tee -a "$OUT/00_SUMMARY.txt"
{
echo "--- package-lock exists? ---"
ls -lh package-lock.json 2>/dev/null || echo "MISSING package-lock.json"
echo ""
echo "--- next-auth version - SAFE METHOD, NO require(package.json) ---"
grep -E '"next-auth"|"@auth' package.json 2>/dev/null || echo "next-auth NOT in package.json"
if [ -f "node_modules/next-auth/package.json" ]; then grep '"version"' node_modules/next-auth/package.json | head -1; else echo "next-auth NOT installed in node_modules"; fi
echo ""
echo "--- Node / npm ---"
node -v; npm -v
echo ""
echo "--- ENV FILES (names only, NEVER print secrets) ---"
ls -la .env* 2>/dev/null || echo "NO .env files"
echo ""
echo "--- .env.example keys (keys only) ---"
if [ -f ".env.example" ]; then cut -d= -f1 .env.example; else echo "MISSING .env.example - CREATE NEEDED"; fi
echo ""
echo "--- Check .gitignore protects .env ---"
grep -q "^\.env" .gitignore 2>/dev/null && echo "YES .env in .gitignore" || echo "NO - .env NOT in .gitignore - RISK"
} > "$OUT/03_DEPS_ENV.txt" 2>&1
cat "$OUT/03_DEPS_ENV.txt"

# A4 - DATABASE FOUNDATION - LAW 8 NO DATA LOSS, NO UNSAFE MIGRATION
echo "" | tee -a "$OUT/00_SUMMARY.txt"
echo "=== A4 DATABASE ===" | tee -a "$OUT/00_SUMMARY.txt"
{
echo "--- Prisma files ---"
ls -lh prisma/ 2>/dev/null || echo "NO prisma/ folder"
echo ""
echo "--- Schema exists? ---"
ls -lh prisma/schema.prisma 2>/dev/null || echo "MISSING prisma/schema.prisma"
echo ""
echo "--- Migrations ---"
ls -R prisma/migrations 2>/dev/null || echo "NO migrations folder"
echo ""
echo "--- Prisma validate (READ ONLY, NO MIGRATION) ---"
npx prisma validate 2>&1 || echo "PRISMA VALIDATE FAILED"
echo ""
echo "--- Models in schema ---"
grep -E "^model |^enum " prisma/schema.prisma 2>/dev/null || echo "NO MODELS FOUND"
} > "$OUT/04_DATABASE.txt" 2>&1
cat "$OUT/04_DATABASE.txt"

# A5 - API FOUNDATION
echo "" | tee -a "$OUT/00_SUMMARY.txt"
echo "=== A5 API ===" | tee -a "$OUT/00_SUMMARY.txt"
{
echo "--- API routes ---"
find app/api -type f 2>/dev/null | sort || echo "NO app/api folder"
echo ""
echo "--- /api/v1 exists? ---"
ls -la app/api/v1/ 2>/dev/null || echo "MISSING app/api/v1 - CREATE NEEDED"
echo ""
echo "--- Auth route ---"
find app/api -path "*auth*" 2>/dev/null || echo "NO auth API route"
} > "$OUT/05_API.txt" 2>&1
cat "$OUT/05_API.txt"

# A6 - DEV INFRASTRUCTURE
echo "" | tee -a "$OUT/00_SUMMARY.txt"
echo "=== A6 INFRA ===" | tee -a "$OUT/00_SUMMARY.txt"
{
echo "--- Config files ---"
ls -lh next.config.* tsconfig.json tailwind.config.* vercel.json Dockerfile .github/workflows/ 2>&1
echo ""
echo "--- Feature Registry ---"
ls -lh FEATURE* REGISTRY* docs/ 2>&1 | head -20
} > "$OUT/06_INFRA.txt" 2>&1
cat "$OUT/06_INFRA.txt"

# BUILD TEST - LAW 9 TEST EVERY SIGNIFICANT CHANGE
echo "" | tee -a "$OUT/00_SUMMARY.txt"
echo "=== BUILD TEST ===" | tee -a "$OUT/00_SUMMARY.txt"
npm run build > "$OUT/07_BUILD.txt" 2>&1
BUILD_CODE=$?
echo "BUILD EXIT CODE: $BUILD_CODE" | tee -a "$OUT/00_SUMMARY.txt"
tail -n 60 "$OUT/07_BUILD.txt"

# C - COMPLETION INTERVIEW - TRUTHFUL YES/NO/NA ONLY
echo "" | tee -a "$OUT/00_SUMMARY.txt"
echo "===== C. COMPLETION INTERVIEW =====" | tee -a "$OUT/08_INTERVIEW.txt"
echo "Answer based on evidence files above. NO = BLOCKS completion." | tee -a "$OUT/08_INTERVIEW.txt"
{
echo "1. Entire repo inspected? -> CHECK 01_REPOSITORY.txt - YES if file exists"
echo "2. All required files verified? -> CHECK 01 + 02 - NO if MISSING found"
echo "3. Duplicates resolved? -> CHECK 01 - NO if >1 prisma.ts / schema.prisma"
echo "4. Dependencies declared + installed? -> CHECK 03 - NO if MISSING"
echo "5. Production build passes? -> BUILD EXIT CODE: $BUILD_CODE - YES only if 0"
echo "6. App starts? -> NOT TESTED IN THIS RUN - NA / NO"
echo "7. DB connects? -> NOT TESTED - NA - DO NOT CLAIM YES WITHOUT DATABASE_URL"
echo "8. Prisma schema + migrations verified? -> CHECK 04 - NO if validate failed"
echo "9. Essential APIs passed? -> CHECK 05 - NO if /api/v1 missing"
echo "10. Env correctly configured? -> CHECK 03 - NO if .env.example missing"
echo "11. Backup + restore tested? -> BACKUP CREATED AT $BACKUP - Restore NOT tested yet"
echo "12. Critical/high defects resolved? -> NO if BUILD EXIT != 0"
echo "13. Production config verified? -> CHECK 06"
echo "14. Documentation complete? -> NO - reports just created, need review"
echo "15. Evidence for every claim? -> YES - files in $OUT"
echo ""
echo "PART ONE STATUS: NOT COMPLETE UNTIL ALL MANDATORY = YES + OWNER APPROVAL"
echo "LAW 12: PART TWO CANNOT BEGIN UNTIL PART ONE PASSES GATE"
} | tee -a "$OUT/08_INTERVIEW.txt" | tee -a "$OUT/00_SUMMARY.txt"

echo ""
echo "========================================"
echo "PART ONE ENGINE FINISHED"
echo "REPORTS: $OUT"
echo "BACKUP: $BACKUP"
echo "BUILD CODE: $BUILD_CODE"
echo "========================================"
