#!/usr/bin/env bash

set -Eeuo pipefail

ROOT="$(pwd)"
BACKUP="$ROOT/.tooris-backups/auth-repair"
REPORT="$ROOT/TOORIS_AUTH_REPAIR_REPORT.txt"

mkdir -p "$BACKUP"

echo "======================================"
echo " TOORIS AUTHENTICATION REPAIR ENGINE"
echo "======================================"

{
echo "TOORIS AUTHENTICATION REPAIR"
echo "DATE: $(date)"
echo "PROJECT: $ROOT"
echo ""

echo "===== 1. BACKUP ====="

cp package.json "$BACKUP/package.json"

if [ -f package-lock.json ]; then
  cp package-lock.json "$BACKUP/package-lock.json"
fi

echo "Package backups completed."

echo ""
echo "===== 2. INSPECT AUTHENTICATION ====="

echo "--- Existing imports ---"

grep -RIn \
  --include='*.ts' \
  --include='*.tsx' \
  --exclude-dir=node_modules \
  --exclude-dir=.next \
  "next-auth" app lib src 2>/dev/null || true

echo ""
echo "===== 3. DETECT VERSION ====="

if grep -RIlE \
  --include='*.ts' \
  --include='*.tsx' \
  'NextAuthOptions|getServerSession|next-auth/next|NextAuth\(req' \
  app lib src 2>/dev/null | grep -q .; then

  VERSION="4.24.15"
  echo "Legacy API detected: selecting NextAuth v4."

elif grep -RIlE \
  --include='*.ts' \
  --include='*.tsx' \
  'export const \{[^}]*handlers|NextAuthConfig|export const \{[^}]*auth' \
  app lib src 2>/dev/null | grep -q .; then

  VERSION="beta"
  echo "NextAuth v5 API detected."

else
  VERSION="4.24.15"
  echo "No decisive v5 configuration detected."
  echo "Preserving legacy-compatible v4 architecture."
fi

echo "Selected dependency: next-auth@$VERSION"

echo ""
echo "===== 4. CHECK DEPENDENCY ====="

node -e '
const p = require("./package.json");
console.log("Declared version:",
  p.dependencies?.["next-auth"] ||
  p.devDependencies?.["next-auth"] ||
  "NOT DECLARED");
'

echo ""
echo "===== 5. INSTALL / REPAIR ====="

if [ -f pnpm-lock.yaml ]; then
  pnpm add "next-auth@$VERSION"
elif [ -f yarn.lock ]; then
  yarn add "next-auth@$VERSION"
elif [ -f bun.lock ] || [ -f bun.lockb ]; then
  bun add "next-auth@$VERSION"
else
  npm install "next-auth@$VERSION"
fi

echo ""
echo "===== 6. VERIFY INSTALLATION ====="

node -e '
const p = require("next-auth/package.json");
console.log("Installed NextAuth:", p.version);
'

echo ""
echo "===== 7. VERIFY AUTHENTICATION IMPORT ====="

node -e '
for (const name of ["next-auth", "next-auth/jwt"]) {
  try {
    require.resolve(name);
    console.log("AVAILABLE:", name);
  } catch (e) {
    console.error("MISSING:", name);
    process.exitCode = 1;
  }
}
'

echo ""
echo "===== 8. PRODUCTION BUILD ====="

if npm run build; then
  echo ""
  echo "BUILD: SUCCESS"
else
  echo ""
  echo "BUILD: FAILED"
  echo "Next error requires targeted inspection."
fi

echo ""
echo "===== REPAIR COMPLETE ====="

} 2>&1 | tee "$REPORT"

echo ""
echo "REPORT: $REPORT"
echo "BACKUP: $BACKUP"
