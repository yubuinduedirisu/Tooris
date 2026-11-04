#!/usr/bin/env bash
set -u
REPORT="$(pwd)/TOORIS_FULL_INSPECTION_REPORT.txt"
echo "TOORIS PROJECT INSPECTION" > "$REPORT"
echo "Started: $(date -u)" >> "$REPORT"
echo "Project: $(pwd)" >> "$REPORT"
echo "" >> "$REPORT"
echo "==== 1. PROJECT STRUCTURE ====" >> "$REPORT"
find . -maxdepth 3 -not -path './node_modules/*' -not -path './.git/*' -not -path './.next/*' -type f | sort >> "$REPORT"
echo "" >> "$REPORT"
echo "==== 2. PACKAGE CONFIGURATION ====" >> "$REPORT"
if [ -f package.json ]; then echo "FOUND: package.json" >> "$REPORT"; cat package.json >> "$REPORT"; fi
echo "" >> "$REPORT"
echo "==== 3. PRISMA DATABASE SCHEMA ====" >> "$REPORT"
if [ -f prisma/schema.prisma ]; then cat prisma/schema.prisma >> "$REPORT"; else echo "MISSING: prisma/schema.prisma" >> "$REPORT"; fi
echo "" >> "$REPORT"
echo "==== 4. AUTH AND SECURITY FILES ====" >> "$REPORT"
find . -maxdepth 5 -type f \( -iname '*auth*' -o -iname '*middleware*' -o -iname '*permission*' -o -iname '*role*' -o -iname '*security*' \) -not -path './node_modules/*' -not -path './.git/*' -not -path './.next/*' >> "$REPORT"
echo "" >> "$REPORT"
echo "==== 5. API ROUTES ====" >> "$REPORT"
find app/api -type f 2>/dev/null | sort >> "$REPORT"
echo "" >> "$REPORT"
echo "==== 6. TESTING INFRASTRUCTURE ====" >> "$REPORT"
find . -maxdepth 4 -type f \( -iname '*test*' -o -iname '*spec*' -o -iname '*jest*' -o -iname '*vitest*' -o -iname '*playwright*' \) -not -path './node_modules/*' -not -path './.git/*' >> "$REPORT"
echo "" >> "$REPORT"
echo "==== 7. FUTURE REGISTRY AND CODE INTELLIGENCE ====" >> "$REPORT"
grep -RnE 'FutureProposal|FutureRegistry|FutureRevision|FutureReview|FutureCollaborator|FutureAuditEvent|CodeIntelligence|CodeGenerator|Foundation' --include='*.ts' --include='*.tsx' --include='*.prisma' --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=.next . 2>/dev/null >> "$REPORT" || true
echo "" >> "$REPORT"
echo "==== 8. ENVIRONMENT VARIABLE NAMES ====" >> "$REPORT"
if [ -f .env.example ]; then sed -E 's/=.*/=<VALUE HIDDEN>/' .env.example >> "$REPORT"; else echo "No .env.example found." >> "$REPORT"; fi
echo "" >> "$REPORT"
echo "==== 9. GIT STATUS ====" >> "$REPORT"
git status --short 2>/dev/null >> "$REPORT" || true
echo "" >> "$REPORT"
echo "==== 10. AVAILABLE VALIDATION COMMANDS ====" >> "$REPORT"
if [ -f package.json ]; then node -e "const p=require('./package.json'); console.log(JSON.stringify(p.scripts||{},null,2));" >> "$REPORT" 2>&1; fi
echo "" >> "$REPORT"
echo "==== 11. INSPECTION RESULT ====" >> "$REPORT"
echo "Inspection completed: $(date -u)" >> "$REPORT"
echo "No project files were intentionally modified by this inspection." >> "$REPORT"
echo "INSPECTION COMPLETED."
echo "Report created: $REPORT"
