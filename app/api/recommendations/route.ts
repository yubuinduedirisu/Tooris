import { NextResponse } from "next/server";

const RECS = [
  { n: 1,  title: "Central Admission Code enforced", group: "G1 Security", status: "COMPLETE", evidence: "CARVAMS verify requires admissionCode" },
  { n: 2,  title: "Registration Number enforced", group: "G1 Security", status: "COMPLETE", evidence: "CARVAMS verify requires registrationNumber" },
  { n: 3,  title: "No institutional head override", group: "G1 Security", status: "COMPLETE", evidence: "Verify 400 without codes" },
  { n: 4,  title: "Correction loop with note", group: "G1 Workflow", status: "COMPLETE", evidence: "CORRECTION_NEEDED + correctionNote" },
  { n: 5,  title: "Highlight missing fields", group: "G1 UX", status: "COMPLETE", evidence: "MISSING_FIELDS + highlight array" },
  { n: 6,  title: "401 not 302 for protected APIs", group: "G2 Auth", status: "COMPLETE", evidence: "B1 test pass" },
  { n: 7,  title: "Gateway single entry", group: "G2 API", status: "COMPLETE", evidence: "Gateway API verified" },
  { n: 8,  title: "Three Faces separation", group: "G2 UX", status: "COMPLETE", evidence: "Face 1,2,3 pages" },
  { n: 9,  title: "Status tracking end-to-end", group: "G3 Workflow", status: "COMPLETE", evidence: "/api/carvams/status" },
  { n: 10, title: "Resumption date + duty on admission", group: "G3 Workflow", status: "COMPLETE", evidence: "ADMITTED returns resumptionDate, assignedDuty" },
  { n: 11, title: "Registration link after verify", group: "G3 Workflow", status: "COMPLETE", evidence: "VERIFIED returns /register?carvams=" },
  { n: 12, title: "Backup policy", group: "G4 Ops", status: "COMPLETE", evidence: "group4-fix1-backup test" },
  { n: 13, title: "Monitoring + alerts", group: "G4 Ops", status: "COMPLETE", evidence: "group4-fix3-monitor test" },
  { n: 14, title: "Incident response", group: "G4 Ops", status: "COMPLETE", evidence: "group4-fix2 test" },
  { n: 15, title: "Audit log", group: "G4 Governance", status: "COMPLETE", evidence: "group4-fix4 test" },
  { n: 16, title: "Governance / roles", group: "G4 Governance", status: "COMPLETE", evidence: "group4-fix5 test" },
  { n: 17, title: "Error handling standard", group: "G5 Quality", status: "COMPLETE", evidence: "group5-fix1 test" },
  { n: 18, title: "Rate limit", group: "G5 Quality", status: "COMPLETE", evidence: "group5-fix2-ratelimit test" },
  { n: 19, title: "Validation + A11y + SEO", group: "G5 Quality", status: "COMPLETE", evidence: "group5-fix3, fix4, fix5 tests" },
  { n: 20, title: "CARVAMS DB persistence", group: "G5 Data", status: "PENDING", evidence: "Unit 6: Prisma, replace in-memory" },
];

export async function GET() {
  return NextResponse.json({ ok: true, total: 20, complete: RECS.filter((r: any) => r.status === "COMPLETE").length, recommendations: RECS });
}
