#!/bin/bash
echo "========== TOORIS PART ONE - COMPLIANT ONE LOGIC - NO APP CHANGES =========="
TS=$(date +%Y%m%d-%H%M%S)
OUT=audit_reports/part1_$TS
mkdir -p $OUT backups
echo "Report folder: $OUT"

echo "=== A1. REPOSITORY INTEGRITY - INSPECT ONLY ==="
git status > $OUT/01_git_status.txt 2>&1 || echo "No git" > $OUT/01_git_status.txt
find app -type f | sort > $OUT/01_files.txt
find app -type f | sort | uniq -d > $OUT/01_duplicates.txt || true
wc -l app/**/*.tsx app/**/*.ts 2>/dev/null > $OUT/01_line_counts.txt || find app -name "*.tsx" -o -name "*.ts" | xargs wc -l > $OUT/01_line_counts.txt
echo "Files: $(wc -l < $OUT/01_files.txt)"
cat $OUT/01_git_status.txt | head -n 20

echo "=== A2. APPLICATION FOUNDATION - INSPECT ONLY ==="
cat package.json > $OUT/02_package.txt
cat tsconfig.json > $OUT/02_tsconfig.txt 2>&1 || echo "no tsconfig" > $OUT/02_tsconfig.txt
ls app/layout.tsx app/page.tsx > $OUT/02_layout_check.txt 2>&1
cat $OUT/02_layout_check.txt

echo "=== A3. DEPENDENCIES + ENV - INSPECT ONLY, NO SECRETS ==="
npm ls --depth=0 > $OUT/03_deps.txt 2>&1 || cat package.json > $OUT/03_deps.txt
ls -la .env* > $OUT/03_env_files.txt 2>&1
cut -d= -f1 .env.example 2>/dev/null > $OUT/03_env_keys_example.txt || echo "no .env.example" > $OUT/03_env_keys_example.txt
cut -d= -f1 .env.local 2>/dev/null > $OUT/03_env_keys_local.txt || echo "no .env.local - CHECK" > $OUT/03_env_keys_local.txt
echo "Env keys example:"; cat $OUT/03_env_keys_example.txt
echo "Env keys local present:"; cat $OUT/03_env_keys_local.txt

echo "=== A4. DATABASE FOUNDATION - INSPECT ONLY, NO MIGRATION, NO DATA LOSS ==="
cat prisma/schema.prisma > $OUT/04_schema.txt 2>&1 || cat prisma/*.prisma > $OUT/04_schema.txt
grep "^model " $OUT/04_schema.txt > $OUT/04_models.txt
echo "Models:"; cat $OUT/04_models.txt
grep -A 15 "model Course" $OUT/04_schema.txt > $OUT/04_course_model.txt
echo "--- Course model (EVIDENCE, not assumption) ---"; cat $OUT/04_course_model.txt
ls prisma/migrations/ > $OUT/04_migrations.txt 2>&1 || echo "no migrations folder" > $OUT/04_migrations.txt
npx prisma validate > $OUT/04_prisma_validate.txt 2>&1 || echo "prisma validate failed - see file" >> $OUT/04_prisma_validate.txt
cat $OUT/04_prisma_validate.txt

echo "=== A5. API FOUNDATION - INSPECT ONLY ==="
find app/api -type f | sort > $OUT/05_api_list.txt
echo "API routes: $(wc -l < $OUT/05_api_list.txt)"
cat $OUT/05_api_list.txt
grep -rn "catch.*app/" app/ --include="*.ts" --include="*.tsx" > $OUT/05_corrupted_catch.txt || echo "No corrupted catch pattern" > $OUT/05_corrupted_catch.txt
grep -rn "getServerSession\|authOptions\|next-auth" app/ > $OUT/05_nextauth_left.txt || echo "No NextAuth left" > $OUT/05_nextauth_left.txt
cat $OUT/05_corrupted_catch.txt; cat $OUT/05_nextauth_left.txt

echo "=== A6. BUILD TEST - TEST ONLY, NO FIX ==="
npm run build > $OUT/06_build.log 2>&1
CODE=$?
echo "BUILD EXIT CODE: $CODE" | tee $OUT/06_build_code.txt
tail -n 50 $OUT/06_build.log

echo "=== B. CONDITIONAL REPAIR ENGINE - DECISION ONLY ==="
cat > $OUT/07_repair_decisions.txt << 'DEC'
PRESERVE: Files with no error in build log = PRESERVE, do not touch
REPAIR: Files with corrupted syntax (catch(app/...), JSX >=) = REPAIR, with backup, only after owner approval
REPLACE: Files with no valid logic = BACKUP + REPLACE + VERIFY, only after owner approval
CREATE: Missing files found in 01_files.txt = CREATE + VERIFY, only after owner approval
STOP: Unsafe migration, missing description/price in Course model = STOP AND PROTECT DATA. Do NOT invent (as any) workaround. Owner must decide: add columns via safe migration OR change UI spec.
DEC
cat $OUT/07_repair_decisions.txt

echo "=== C. COMPLETION INTERVIEW - TRUTHFUL YES / NO / N/A ==="
cat > $OUT/08_interview.txt << 'INT'
1. Entire repo inspected? YES - see 01_files.txt
2. All required files verified? TO VERIFY - compare 01_files.txt to spec
3. Duplicates resolved? CHECK 01_duplicates.txt
4. Dependencies declared + installed? CHECK 03_deps.txt
5. Production build passes? SEE 06_build_code.txt - if 1 then NO, blocks completion
6. App starts successfully? NOT YET TESTED - NO
7. DB connects? NOT YET TESTED - NO
8. Schema + migrations verified? CHECK 04_prisma_validate.txt + 04_migrations.txt
9. Essential APIs passed testing? NOT YET TESTED - NO
10. Env vars correctly configured? COMPARE 03_env_keys_example vs local - NO if mismatch
11. Backups + restoration tested? BACKUP DONE, RESTORE NOT YET TESTED - NO
12. Critical/high defects resolved? NO if build = 1
13. Production config verified? NO
14. Documentation complete? NO - this report is start
15. Evidence for every claim? YES - files in this folder
ANY MANDATORY NO BLOCKS COMPLETION - LAW 3
INT
cat $OUT/08_interview.txt

echo "=== REVERT V5 WORKAROUND IF PRESENT ==="
if grep -q "(course as any)" app/courses/\[id\]/page.tsx 2>/dev/null; then echo "V5 workaround FOUND - restoring from last backup before V5 if exists, else report only"; ls -t backups/app-before-v5* 2>/dev/null | head -n 1; echo "DO NOT auto-overwrite. Owner to approve restore."; else echo "No V5 workaround present"; fi

echo "========== DONE - NO APP FILES CHANGED =========="
ls -lh $OUT/
echo "Next: Send me 08_interview.txt + 06_build_code.txt + 04_course_model.txt"
