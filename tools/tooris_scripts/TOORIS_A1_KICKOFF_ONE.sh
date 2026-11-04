#!/bin/bash
# TOORIS PART ONE - A1 REPOSITORY INTEGRITY
# IDENTIFY -> INSPECT -> VERIFY -> PLAN -> BACKUP -> IMPLEMENT -> TEST -> VERIFY -> DOCUMENT -> CLOSE
# IF exists + correct = PRESERVE
# IF exists + spoiled = REPAIR
# IF corrupted / scratch = BACKUP, REPLACE, VERIFY
# IF missing = CREATE, VERIFY
# IF duplicate = IDENTIFY AUTHORITATIVE, RESOLVE
# IF repair fails = RESTORE, REPORT, INVESTIGATE
TS=$(date +%Y%m%d-%H%M%S)
OUT=audit_reports/part1_A1_$TS
mkdir -p $OUT backups
echo "========== TOORIS A1 KICKOFF =========="
echo "Status: IN PROGRESS"

# 1. BACKUP FIRST - Law 7
cp -r app backups/app-A1-$TS 2>/dev/null
cp package.json backups/package-A1-$TS.json 2>/dev/null
echo "BACKUP: DONE -> backups/app-A1-$TS"

# 2. INSPECT - Complete repository
echo "--- INSPECT: Files ---"
find . -type f -not -path "./node_modules/*" -not -path "./.git/*" -not -path "./.next/*" | sort > $OUT/01_all_files.txt
find app -type f | sort > $OUT/02_app_files.txt
ls -R app > $OUT/03_app_tree.txt 2>&1
echo "Total files: $(wc -l < $OUT/01_all_files.txt)"
echo "App files: $(wc -l < $OUT/02_app_files.txt)"

# 3. VERIFY - Missing, duplicated, corrupted, conflicting
echo "--- VERIFY: Duplicates ---"
find app -type f | sort | uniq -d > $OUT/04_duplicates.txt
cat $OUT/04_duplicates.txt || echo "No duplicate paths"
echo "--- VERIFY: Git status ---"
git status > $OUT/05_git_status.txt 2>&1 || echo "NO GIT" > $OUT/05_git_status.txt
git log --oneline -n 10 > $OUT/05_git_log.txt 2>&1 || echo "NO GIT LOG" > $OUT/05_git_log.txt
cat $OUT/05_git_status.txt | head -n 30

echo "--- VERIFY: Authoritative locations ---"
ls -d app/api/v1 2>/dev/null > $OUT/06_api_v1_check.txt || echo "MISSING: app/api/v1 - TO CREATE IN A5" > $OUT/06_api_v1_check.txt
ls app/layout.tsx app/page.tsx > $OUT/06_layout_check.txt 2>&1
cat $OUT/06_api_v1_check.txt; cat $OUT/06_layout_check.txt

echo "--- VERIFY: Corrupted patterns from earlier evidence ---"
grep -rn "catch.*app/" app/ --include="*.ts" --include="*.tsx" > $OUT/07_corrupted_catch.txt || echo "NONE FOUND" > $OUT/07_corrupted_catch.txt
grep -rn "getServerSession\|authOptions\|next-auth" app/ > $OUT/07_nextauth.txt || echo "NONE FOUND" > $OUT/07_nextauth.txt
echo "Corrupted catch lines: $(wc -l < $OUT/07_corrupted_catch.txt)"
echo "NextAuth lines: $(wc -l < $OUT/07_nextauth.txt)"

# 4. DOCUMENT - A1 Report
cat > $OUT/08_A1_report.txt << 'REP'
A1 REPOSITORY INTEGRITY - DECISION
- PRESERVE: All files in 02_app_files.txt with no corruption = PRESERVE, do not touch
- REPAIR: Files in 07_corrupted_catch.txt with spoiled syntax = REPAIR, after owner approval
- REPLACE: Files with no valid logic = BACKUP, REPLACE, VERIFY, after owner approval
- CREATE: Missing files found in 06 checks (e.g. /api/v1) = CREATE, VERIFY, in A5
- DUPLICATE: Files in 04_duplicates.txt = IDENTIFY AUTHORITATIVE VERSION, RESOLVE
- MISSING: To be listed by owner vs approved spec
REP
cat $OUT/08_A1_report.txt

echo "========== A1 DONE - DOCUMENTED, NOT COMPLETE =========="
ls -lh $OUT/
echo "Next: Send me 05_git_status.txt + 04_duplicates.txt + 06_api_v1_check.txt"
