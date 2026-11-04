#!/usr/bin/env bash

set -uo pipefail

ROOT="$(pwd)"
BACKUP="$ROOT/.tooris-backups/step1"
REPORT="$ROOT/TOORIS_STEP1_REPAIR_REPORT.txt"

mkdir -p "$BACKUP"
touch "$REPORT"

exec > >(tee "$REPORT") 2>&1

echo "============================================"
echo "       TOORIS STEP 1 REPAIR ENGINE"
echo "============================================"
echo "DATE: $(date)"
echo "PROJECT: $ROOT"

# --------------------------------------------
# 1. BACKUP SYSTEM
# --------------------------------------------

backup_file() {
    local file="$1"

    if [ -f "$file" ]; then
        local destination="$BACKUP/$file"
        mkdir -p "$(dirname "$destination")"
        cp -p "$file" "$destination"
        echo "BACKUP CREATED: $file"
    fi
}

# --------------------------------------------
# 2. PACKAGE.JSON VALIDATION
# --------------------------------------------

echo
echo "===== PACKAGE CONFIGURATION ====="

if [ ! -f package.json ]; then
    echo "ERROR: package.json missing."
    echo "STOPPING: Cannot safely reconstruct dependencies."
    exit 1
fi

if ! node -e "JSON.parse(require('fs').readFileSync('package.json','utf8'))" 2>/dev/null; then
    echo "CORRUPT: package.json"
    backup_file package.json
    echo "MANUAL REPAIR REQUIRED: Existing dependencies must be recovered."
    exit 1
else
    echo "VALID: package.json"
fi

# Add missing standard scripts without replacing existing ones.

node <<'NODE'
const fs = require("fs");
const file = "package.json";
const pkg = JSON.parse(fs.readFileSync(file, "utf8"));

pkg.scripts ||= {};

const required = {
  dev: "next dev",
  build: "next build",
  start: "next start"
};

let changed = false;

for (const [name, command] of Object.entries(required)) {
  if (!pkg.scripts[name]) {
    pkg.scripts[name] = command;
    console.log("MISSING SCRIPT REPAIRED:", name);
    changed = true;
  } else {
    console.log("EXISTING SCRIPT PRESERVED:", name);
  }
}

if (changed) {
  fs.writeFileSync(file, JSON.stringify(pkg, null, 2) + "\n");
}
NODE

# --------------------------------------------
# 3. TYPESCRIPT CONFIGURATION
# --------------------------------------------

echo
echo "===== TYPESCRIPT CONFIGURATION ====="

if [ ! -f tsconfig.json ]; then
    echo "MISSING: Creating tsconfig.json"

    cat > tsconfig.json <<'EOF'
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{"name": "next"}]
  },
  "include": [
    "next-env.d.ts",
    ".next/types/**/*.ts",
    "**/*.ts",
    "**/*.tsx"
  ],
  "exclude": ["node_modules"]
}
EOF

else
    if ! node -e "JSON.parse(require('fs').readFileSync('tsconfig.json','utf8'))" 2>/dev/null; then
        echo "CORRUPT: tsconfig.json"
        backup_file tsconfig.json

        cat > tsconfig.json <<'EOF'
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{"name": "next"}]
  },
  "include": [
    "next-env.d.ts",
    ".next/types/**/*.ts",
    "**/*.ts",
    "**/*.tsx"
  ],
  "exclude": ["node_modules"]
}
EOF
        echo "REPLACED: Invalid JSON configuration."
    else
        echo "VALID: tsconfig.json preserved."
    fi
fi

# --------------------------------------------
# 4. NEXT.JS CONFIGURATION
# --------------------------------------------

echo
echo "===== NEXT.JS CONFIGURATION ====="

NEXT_FILES=()

for file in next.config.js next.config.mjs next.config.ts; do
    if [ -f "$file" ]; then
        NEXT_FILES+=("$file")
    fi
done

if [ "${#NEXT_FILES[@]}" -eq 0 ]; then
    echo "MISSING: Creating next.config.mjs"

    cat > next.config.mjs <<'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {};

export default nextConfig;
EOF

elif [ "${#NEXT_FILES[@]}" -eq 1 ]; then
    echo "FOUND: ${NEXT_FILES[0]}"
    echo "PRESERVED: Existing Next.js configuration."
else
    echo "WARNING: Multiple Next.js configurations found."
    printf '%s\n' "${NEXT_FILES[@]}"
    echo "CONFLICT: Requires compatibility verification."
    echo "No configuration deleted."
fi

# --------------------------------------------
# 5. GITIGNORE REPAIR
# --------------------------------------------

echo
echo "===== GITIGNORE ====="

touch .gitignore
backup_file .gitignore

for entry in node_modules .next .env; do
    if ! grep -Fxq "$entry" .gitignore; then
        echo "$entry" >> .gitignore
        echo "ADDED: $entry"
    else
        echo "PRESERVED: $entry"
    fi
done

if ! grep -Fxq '.env.*' .gitignore; then
    echo '.env.*' >> .gitignore
fi

if ! grep -Fxq '!.env.example' .gitignore; then
    echo '!.env.example' >> .gitignore
fi

# --------------------------------------------
# 6. ENVIRONMENT PROTECTION
# --------------------------------------------

echo
echo "===== ENVIRONMENT FILES ====="

for file in .env .env.local .env.example; do
    if [ -f "$file" ]; then
        echo "FOUND: $file"
    else
        echo "NOT FOUND: $file"
    fi
done

echo "Environment contents were not displayed or modified."

# --------------------------------------------
# 7. PRISMA DETECTION
# --------------------------------------------

echo
echo "===== PRISMA CONFIGURATION ====="

find . -maxdepth 4 -type f \
    \( -name 'schema.prisma' -o -iname 'prisma.ts' \) \
    -not -path './node_modules/*' \
    -not -path './.git/*' \
    -print

if [ -f prisma/schema.prisma ]; then
    echo "FOUND: Standard Prisma schema."
else
    echo "NOTICE: Standard Prisma schema not found."
fi

echo "Existing Prisma files preserved."

# --------------------------------------------
# 8. DIRECTORY VALIDATION
# --------------------------------------------

echo
echo "===== PROJECT STRUCTURE ====="

for dir in app src/app lib src/lib components prisma public; do
    if [ -d "$dir" ]; then
        echo "EXISTS: $dir"
    else
        echo "NOT PRESENT: $dir"
    fi
done

# --------------------------------------------
# 9. DEPENDENCY VALIDATION
# --------------------------------------------

echo
echo "===== DEPENDENCIES ====="

if [ -d node_modules ]; then
    echo "FOUND: node_modules"

    node -e "
    const p=require('./package.json');
    for (const name of ['next','react','react-dom','typescript','prisma','@prisma/client','next-auth']) {
      const version=p.dependencies?.[name] || p.devDependencies?.[name];
      console.log(name + ': ' + (version || 'not declared'));
    }"
else
    echo "NOTICE: Dependencies not installed."
fi

# --------------------------------------------
# 10. BUILD VERIFICATION
# --------------------------------------------

echo
echo "===== BUILD VERIFICATION ====="

if [ -d node_modules ] && [ -x node_modules/.bin/next ]; then
    echo "RUNNING NEXT.JS BUILD..."

    npm run build
    BUILD_STATUS=$?

    if [ "$BUILD_STATUS" -eq 0 ]; then
        echo "BUILD: SUCCESS"
    else
        echo "BUILD: FAILED"
        echo "BUILD ERRORS REQUIRE TARGETED REPAIR."
    fi
else
    echo "BUILD: BLOCKED - Next.js dependencies unavailable."
    BUILD_STATUS=2
fi

# --------------------------------------------
# 11. FINAL REPORT
# --------------------------------------------

echo
echo "============================================"
echo "          STEP 1 ENGINE FINISHED"
echo "============================================"

echo "BACKUP: $BACKUP"
echo "REPORT: $REPORT"
echo "BUILD EXIT CODE: ${BUILD_STATUS:-NOT RUN}"

echo "No existing Prisma, authentication or security"
echo "implementation was blindly replaced."

echo "============================================"

