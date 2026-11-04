import os
import json
import csv
import subprocess
from pathlib import Path
from datetime import datetime

ROOT = Path.cwd()

IGNORE = {
    "node_modules", ".git", ".next", "dist", "build",
    ".vercel", "__pycache__", ".venv", "venv",
    "coverage", ".turbo"
}

report = []
findings = []

def add(section, item, status, evidence, next_action):
    findings.append({
        "Section": section,
        "Item": item,
        "Status": status,
        "Evidence": evidence,
        "Next Action": next_action
    })

def exists(path):
    return (ROOT / path).exists()

def read(path):
    try:
        return (ROOT / path).read_text(errors="ignore")
    except Exception:
        return ""

def files_in(folder):
    path = ROOT / folder
    if not path.exists():
        return []
    return [
        p for p in path.rglob("*")
        if p.is_file()
        and not any(x in IGNORE for x in p.parts)
    ]

print("\n========================================")
print("       TOORIS PROJECT AUDIT SCANNER")
print("========================================")
print("Project:", ROOT)
print("Date:", datetime.now().isoformat(timespec="seconds"))

# 1. PROJECT FOUNDATION
foundation = {
    "package.json": "Node.js project configuration",
    "tsconfig.json": "TypeScript configuration",
    "next.config.js": "Next.js configuration",
    "next.config.mjs": "Next.js configuration",
    "next.config.ts": "Next.js configuration",
    "tailwind.config.js": "Tailwind configuration",
    "tailwind.config.ts": "Tailwind configuration",
    "postcss.config.js": "PostCSS configuration",
    "prisma/schema.prisma": "Prisma database schema",
    ".env.example": "Environment variable template",
    ".gitignore": "Git ignore configuration",
}

for path, description in foundation.items():
    if exists(path):
        add("Foundation", description, "FOUND",
            path + " exists", "Inspect configuration and verify operation")
    else:
        add("Foundation", description, "NOT FOUND",
            path + " missing", "Check whether this component is required")

# 2. PACKAGE SCRIPTS
package = {}
try:
    package = json.loads(read("package.json"))
except Exception:
    pass

scripts = package.get("scripts", {})

for name in ["dev", "build", "start", "lint", "test", "typecheck"]:
    if name in scripts:
        add("Development", name, "FOUND",
            scripts[name], "Run and verify the command")
    else:
        add("Development", name, "NOT CONFIGURED",
            "Script missing from package.json",
            "Add only if required")

# 3. APPLICATION STRUCTURE
for folder in ["app", "pages", "src/app", "src/pages"]:
    if exists(folder):
        add("Application", folder, "FOUND",
            str(len(files_in(folder))) + " files detected",
            "Inspect implemented routes and functionality")

# 4. API ENDPOINTS
api_files = [
    p for p in files_in("app")
    if "/api/" in p.as_posix()
]

api_files += [
    p for p in files_in("src/app")
    if "/api/" in p.as_posix()
]

if api_files:
    for p in api_files:
        add("API", str(p.relative_to(ROOT)), "FOUND",
            "API route file exists",
            "Test HTTP methods, validation, authorization and responses")
else:
    add("API", "API endpoints", "NOT FOUND",
        "No API route files detected",
        "Inspect API implementation requirements")

# 5. AUTHENTICATION AND SECURITY
security_terms = {
    "Registration": ["register", "signup"],
    "Login": ["login", "signin"],
    "Authentication": ["auth", "session"],
    "Authorization": ["authorize", "permission", "rbac"],
    "Middleware": ["middleware"],
    "Multi-tenancy": ["tenant", "institution"],
    "Gateway": ["gateway"],
    "Audit logging": ["auditlog", "audit-log"],
    "Rate limiting": ["ratelimit", "rate-limit"],
}

all_source = ""
source_files = []

for folder in ["app", "src", "lib", "middleware.ts", "prisma"]:
    if (ROOT / folder).is_file():
        source_files.append(ROOT / folder)
    elif (ROOT / folder).is_dir():
        source_files.extend(files_in(folder))

for p in source_files:
    if p.is_file() and p.suffix in {
        ".ts", ".tsx", ".js", ".jsx", ".prisma"
    }:
        all_source += "\n" + read(str(p.relative_to(ROOT))).lower()

for feature, terms in security_terms.items():
    matched = [term for term in terms if term in all_source]
    if matched:
        add("Security", feature, "EVIDENCE FOUND",
            ", ".join(matched),
            "Verify implementation and perform security tests")
    else:
        add("Security", feature, "NOT DETECTED",
            "No matching indicators found",
            "Inspect requirements and implement if missing")

# 6. DATABASE
schema = read("prisma/schema.prisma")

if schema:
    for model in ["User", "Institution", "Course", "Student"]:
        if ("model " + model) in schema:
            add("Database", model, "FOUND",
                "Model detected in Prisma schema",
                "Verify fields, relations, constraints and migrations")
        else:
            add("Database", model, "NOT DETECTED",
                "Model not detected",
                "Confirm whether this model is required")

    if exists("prisma/migrations"):
        migrations = files_in("prisma/migrations")
        add("Database", "Migrations", "FOUND" if migrations else "EMPTY",
            str(len(migrations)) + " migration files detected",
            "Verify migration history and database synchronization")
    else:
        add("Database", "Migrations", "NOT FOUND",
            "Migration folder missing",
            "Inspect database migration requirements")

# 7. TESTING
test_files = []
for folder in ["tests", "__tests__", "app", "src"]:
    test_files.extend([
        p for p in files_in(folder)
        if any(x in p.name.lower()
               for x in [".test.", ".spec."])
    ])

add("Testing", "Automated test files",
    "FOUND" if test_files else "NOT FOUND",
    str(len(test_files)) + " test files detected",
    "Run tests and add missing tests")

# 8. DOCUMENTATION
documents = [
    "README.md",
    "PRD.md",
    "API_DESIGN.md",
    "docs/DEVELOPMENT_CONTROL.md",
    "docs/MASTER_PLAN.md",
    "docs/SECURITY.md",
    "docs/DEPLOYMENT.md",
]

for doc in documents:
    add("Documentation", doc,
        "FOUND" if exists(doc) else "NOT FOUND",
        "File exists" if exists(doc) else "File missing",
        "Review content, accuracy and completeness")

# 9. TODO / INCOMPLETE MARKERS
todo_count = 0
todo_files = []

for p in source_files:
    if p.is_file() and p.suffix in {
        ".ts", ".tsx", ".js", ".jsx", ".prisma"
    }:
        content = read(str(p.relative_to(ROOT)))
        count = content.count("TODO") + content.count("FIXME")
        if count:
            todo_count += count
            todo_files.append(str(p.relative_to(ROOT)))

add("Code Quality", "TODO / FIXME markers",
    "FOUND" if todo_count else "NONE DETECTED",
    str(todo_count) + " markers in " + str(len(todo_files)) + " files",
    "Review every marker and resolve or document it")

# 10. ENVIRONMENT SAFETY
env_path = ROOT / ".env"
if env_path.exists():
    add("Configuration Security", ".env",
        "PRESENT - REVIEW LOCALLY",
        "Environment file exists",
        "Never expose secrets or commit credentials")
else:
    add("Configuration Security", ".env",
        "NOT FOUND",
        "No root .env file detected",
        "Verify environment setup without exposing secrets")

# 11. GIT STATUS
try:
    result = subprocess.run(
        ["git", "status", "--short"],
        capture_output=True, text=True, timeout=10
    )
    add("Version Control", "Git working tree",
        "AVAILABLE" if result.returncode == 0 else "UNAVAILABLE",
        result.stdout[:2000] if result.returncode == 0
        else result.stderr[:500],
        "Review uncommitted changes")
except Exception as e:
    add("Version Control", "Git status", "ERROR", str(e),
        "Check Git installation")

# 12. OPTIONAL BUILD TEST
if "--build" in os.sys.argv:
    if "build" in scripts:
        print("\nRunning production build...")
        try:
            result = subprocess.run(
                ["npm", "run", "build"],
                capture_output=True, text=True, timeout=600
            )
            add("Build Verification", "Production build",
                "PASSED" if result.returncode == 0 else "FAILED",
                (result.stdout + result.stderr)[-5000:],
                "Fix reported errors and run again")
        except Exception as e:
            add("Build Verification", "Production build",
                "ERROR", str(e), "Investigate build failure")
    else:
        add("Build Verification", "Production build",
            "NOT AVAILABLE", "No build script",
            "Inspect package.json")

# 13. SUMMARY
print("\n\n========== AUDIT SUMMARY ==========")

counts = {}
for item in findings:
    counts[item["Status"]] = counts.get(item["Status"], 0) + 1

for status, count in sorted(counts.items()):
    print(status + ": " + str(count))

print("\nTotal checks:", len(findings))

# 14. SAVE REPORT
report_dir = ROOT / "audit_reports"
report_dir.mkdir(exist_ok=True)

timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")

csv_file = report_dir / ("tooris_audit_" + timestamp + ".csv")
md_file = report_dir / ("tooris_audit_" + timestamp + ".md")

with open(csv_file, "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=[
        "Section", "Item", "Status", "Evidence", "Next Action"
    ])
    writer.writeheader()
    writer.writerows(findings)

with open(md_file, "w", encoding="utf-8") as f:
    f.write("# TOORIS PROJECT AUDIT REPORT\n\n")
    f.write("Date: " + datetime.now().isoformat() + "\n\n")
    f.write("Project: " + str(ROOT) + "\n\n")
    f.write("IMPORTANT: File presence is not proof of functionality.\n")
    f.write("Every feature requires technical verification and testing.\n\n")

    for item in findings:
        f.write("## " + item["Section"] + " — " + item["Item"] + "\n")
        f.write("- Status: " + item["Status"] + "\n")
        f.write("- Evidence: " + item["Evidence"] + "\n")
        f.write("- Next action: " + item["Next Action"] + "\n\n")

print("\nREPORTS GENERATED:")
print(md_file)
print(csv_file)

print("\n========================================")
print("AUDIT FINISHED")
print("No application source files were modified.")
print("========================================")
