#!/usr/bin/env bash

set -u

ROOT="$(pwd)"
DATE="$(date -u +%Y%m%d_%H%M%S)"
OUT="$ROOT/TOORIS_201_COMPLETE_AUDIT_$DATE"

mkdir -p "$OUT"

echo "================================================"
echo "TOORIS COMPLETE 201 FUTURES AUDIT"
echo "================================================"
echo "Project: $ROOT"
echo "Date: $(date -u)"
echo "Output: $OUT"

export TOORIS_ROOT="$ROOT"
export TOORIS_OUT="$OUT"

python3 <<'PY'
import os
import re
import csv
import json
import hashlib
from pathlib import Path
from collections import defaultdict

ROOT = Path(os.environ["TOORIS_ROOT"])
OUT = Path(os.environ["TOORIS_OUT"])

EXPECTED = 201

EXCLUDED = {
    "node_modules", ".git", ".next", "dist",
    "build", "coverage", ".venv"
}

SOURCE_EXTENSIONS = {
    ".md", ".txt", ".json", ".yaml", ".yml",
    ".ts", ".tsx", ".js", ".jsx", ".prisma",
    ".sql", ".py", ".sh", ".csv"
}

def section(title):
    print("\n" + "=" * 75)
    print(title)
    print("=" * 75)

def read_file(path):
    try:
        return path.read_text(
            encoding="utf-8",
            errors="replace"
        )
    except Exception:
        return ""

def files():
    result = []

    for p in ROOT.rglob("*"):
        if not p.is_file():
            continue

        if any(part in EXCLUDED for part in p.parts):
            continue

        if p.suffix.lower() not in SOURCE_EXTENSIONS:
            continue

        if OUT in p.parents:
            continue

        result.append(p)

    return result

ALL_FILES = files()

DOCUMENTS = [
    p for p in ALL_FILES
    if p.suffix.lower() in {
        ".md", ".txt", ".json", ".yaml", ".yml", ".csv"
    }
]

CODE_FILES = [
    p for p in ALL_FILES
    if p.suffix.lower() in {
        ".ts", ".tsx", ".js", ".jsx", ".prisma", ".sql", ".py"
    }
]

contents = {
    p: read_file(p)
    for p in ALL_FILES
}

section("1. MASTER PLAN SOURCE IDENTIFICATION")

master_candidates = [
    p for p in DOCUMENTS
    if "MASTER_PLAN" in p.name.upper()
    or "MASTER PLAN" in p.name.upper()
]

for p in master_candidates:
    print("MASTER PLAN:", p.relative_to(ROOT))

if not master_candidates:
    print("CRITICAL: MASTER PLAN SOURCE NOT IDENTIFIED")

section("2. FUTURE NUMBER EXTRACTION")

pattern = re.compile(
    r'\b(?:SUPER\s+)?FUTURE\s*#?\s*(\d{1,3})\b',
    re.IGNORECASE
)

registry = defaultdict(list)

for p in DOCUMENTS:
    content = contents[p]

    for line_number, line in enumerate(
        content.splitlines(), 1
    ):
        for match in pattern.finditer(line):
            number = int(match.group(1))

            if 1 <= number <= EXPECTED:
                registry[number].append({
                    "file": str(p.relative_to(ROOT)),
                    "line": line_number,
                    "text": line.strip()
                })

section("3. COMPLETE 201-FUTURE REGISTER")

rows = []

for number in range(1, EXPECTED + 1):

    occurrences = registry.get(number, [])

    title = ""
    source = ""
    source_line = ""

    if occurrences:
        # Prefer the authoritative master plan.
        occurrences.sort(
            key=lambda x: (
                "MASTER_PLAN" not in x["file"].upper(),
                len(x["text"])
            )
        )

        chosen = occurrences[0]

        title = chosen["text"]
        source = chosen["file"]
        source_line = chosen["line"]

    if not occurrences:
        definition_status = "MISSING SOURCE DEFINITION"
    else:
        definition_status = "SOURCE REFERENCE FOUND"

    rows.append({
        "future_number": number,
        "source_title_or_heading": title,
        "source_file": source,
        "source_line": source_line,
        "definition_status": definition_status,
        "occurrence_count": len(occurrences),
        "implementation_status": "UNVERIFIED",
        "test_status": "UNVERIFIED",
        "approval_status": "REQUIRES GOVERNANCE VERIFICATION"
    })

    print(
        f"FUTURE {number:03d} | "
        f"{definition_status} | {title[:110]}"
    )

with open(OUT / "FUTURE_201_REGISTER.csv",
          "w", newline="", encoding="utf-8") as f:

    writer = csv.DictWriter(
        f,
        fieldnames=rows[0].keys()
    )

    writer.writeheader()
    writer.writerows(rows)

section("4. NUMBERING AND DUPLICATION CHECK")

missing = [
    r for r in rows
    if r["definition_status"] == "MISSING SOURCE DEFINITION"
]

duplicates = {
    n: occurrences
    for n, occurrences in registry.items()
    if len(occurrences) > 1
}

print("Expected Futures:", EXPECTED)
print("Extracted numbered slots:", len(rows))
print("Missing source definitions:", len(missing))
print("Numbers with repeated references:", len(duplicates))

with open(OUT / "FUTURE_DUPLICATES.json", "w") as f:
    json.dump(duplicates, f, indent=2)

section("5. APPROVAL AND GOVERNANCE VERIFICATION")

governance_terms = [
    "founder approval",
    "founder authority",
    "amendment",
    "new future",
    "future creation",
    "approval authority",
    "master governance",
    "change control",
    "unauthorized amendment",
    "scope protection"
]

governance_results = []

for p in DOCUMENTS:
    content = contents[p].lower()

    for term in governance_terms:
        if term in content:
            governance_results.append({
                "file": str(p.relative_to(ROOT)),
                "term": term
            })

with open(OUT / "GOVERNANCE_EVIDENCE.json", "w") as f:
    json.dump(governance_results, f, indent=2)

for item in governance_results:
    print(item)

section("6. ORIGINAL 16 DEVELOPMENT STAGES")

stage_pattern = re.compile(
    r'\b(?:DEVELOPMENT\s+)?STAGE\s*#?\s*(\d{1,2})\b',
    re.IGNORECASE
)

stages = defaultdict(list)

for p in DOCUMENTS:
    for line_number, line in enumerate(
        contents[p].splitlines(), 1
    ):
        for match in stage_pattern.finditer(line):
            number = int(match.group(1))

            if 1 <= number <= 16:
                stages[number].append({
                    "file": str(p.relative_to(ROOT)),
                    "line": line_number,
                    "text": line.strip()
                })

for n in range(1, 17):
    print(
        f"STAGE {n:02d}: "
        f"{len(stages[n])} references"
    )

with open(OUT / "ORIGINAL_16_STAGES.json", "w") as f:
    json.dump(stages, f, indent=2)

section("7. SACGUARDRISS ARCHITECTURE")

security_files = [
    p for p in ALL_FILES
    if re.search(
        r'sacguard|safeguard',
        str(p),
        re.IGNORECASE
    )
]

for p in security_files:
    print(
        p.relative_to(ROOT),
        "SHA256:",
        hashlib.sha256(
            p.read_bytes()
        ).hexdigest()
    )

section("8. IMPLEMENTATION FILE INVENTORY")

for p in CODE_FILES:
    print(
        p.relative_to(ROOT),
        "LINES:",
        len(contents[p].splitlines())
    )

section("9. API INVENTORY")

api_files = [
    p for p in ALL_FILES
    if "/api/" in str(p).replace("\\", "/")
    and p.name in {"route.ts", "route.js"}
]

for p in api_files:
    print(p.relative_to(ROOT))

section("10. DATABASE INVENTORY")

database_files = [
    p for p in ALL_FILES
    if "prisma" in p.parts
]

for p in database_files:
    print(p.relative_to(ROOT))

section("11. TEST INVENTORY")

test_files = [
    p for p in ALL_FILES
    if (
        "test" in p.name.lower()
        or "spec" in p.name.lower()
    )
]

for p in test_files:
    print(p.relative_to(ROOT))

section("12. IMPLEMENTATION PLACEHOLDER SCAN")

placeholder_pattern = re.compile(
    r'TODO|FIXME|NOT IMPLEMENTED|PLACEHOLDER|COMING SOON',
    re.IGNORECASE
)

for p in CODE_FILES:
    for i, line in enumerate(
        contents[p].splitlines(), 1
    ):
        if placeholder_pattern.search(line):
            print(
                f"{p.relative_to(ROOT)}:{i}: {line.strip()}"
            )

section("13. ARCHITECTURAL DUPLICATION")

names = defaultdict(list)

for p in CODE_FILES:
    names[p.name].append(p)

for name, paths in names.items():
    if len(paths) > 1:
        print("POSSIBLE DUPLICATE:", name)

        for p in paths:
            print("  ", p.relative_to(ROOT))

section("14. DOCUMENTATION AND EVIDENCE")

for p in DOCUMENTS:
    if re.search(
        r'evidence|status|tracking|roadmap|governance|master',
        p.name,
        re.IGNORECASE
    ):
        print(p.relative_to(ROOT))

section("15. FUTURE COMPLETION RULE")

print("""
NO FUTURE IS AUTOMATICALLY MARKED COMPLETE.

Every Future requires:

1. Exact approved definition.
2. Scope and acceptance criteria.
3. Responsible implementation components.
4. Actual working implementation.
5. Relevant automated tests.
6. Successful test evidence.
7. Security review where applicable.
8. Integration verification.
9. Documentation.
10. Authorized approval.

A file reference is not implementation proof.
A code reference is not functionality proof.
A passing build is not Future completion proof.
A passing test suite is not proof that every requirement is covered.
""")

section("16. FINAL REGISTER SUMMARY")

summary = {
    "audit": "TOORIS 201 FUTURES",
    "expected_future_count": EXPECTED,
    "generated_registry_rows": len(rows),
    "missing_source_definitions": len(missing),
    "duplicate_reference_numbers": len(duplicates),
    "original_development_stages": 16,
    "future_completion_claims": 0,
    "automatic_approval": False,
    "source_documents": [
        str(p.relative_to(ROOT))
        for p in master_candidates
    ]
}

with open(OUT / "AUDIT_SUMMARY.json", "w") as f:
    json.dump(summary, f, indent=2)

print(json.dumps(summary, indent=2))

print("\nAUDIT DATA COLLECTION COMPLETED.")
print("Output:", OUT)

PY

echo
echo "================================================"
echo "17. TYPESCRIPT VALIDATION"
echo "================================================"

if [ -f package.json ]; then
    npx tsc --noEmit \
        > "$OUT/TYPESCRIPT_REPORT.txt" 2>&1
    echo "TypeScript exit: $?" 
fi

echo
echo "================================================"
echo "18. PRISMA VALIDATION"
echo "================================================"

if [ -f prisma/schema.prisma ]; then
    npx prisma validate \
        > "$OUT/PRISMA_REPORT.txt" 2>&1
    echo "Prisma exit: $?"
fi

echo
echo "================================================"
echo "19. AUTOMATED TESTS"
echo "================================================"

if [ -f package.json ]; then
    npx vitest run \
        > "$OUT/TEST_REPORT.txt" 2>&1
    echo "Test exit: $?"
fi

echo
echo "================================================"
echo "20. GIT CHANGE CHECK"
echo "================================================"

git status --short > "$OUT/GIT_STATUS.txt" 2>&1

echo
echo "================================================"
echo "AUDIT COMPLETED"
echo "================================================"

echo "Output directory:"
echo "$OUT"

echo
echo "IMPORTANT:"
echo "This audit does not modify application source files."
echo "It does not invent missing Future definitions."
echo "It does not declare Futures complete automatically."
echo "All 201 positions are individually accounted for."
echo "Manual verification remains mandatory."

