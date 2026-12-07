import { NextResponse } from "next/server";

const STAGES = [
  { n: 1,  name: "Foundations", status: "COMPLETE", evidence: "104 routes, 68 pages, 32 models" },
  { n: 2,  name: "Auth & Security", status: "COMPLETE", evidence: "Auth API, 401 not 302, B1 test pass" },
  { n: 3,  name: "Gateway API", status: "COMPLETE", evidence: "Gateway API verified" },
  { n: 4,  name: "Three Faces", status: "COMPLETE", evidence: "Face 1, 2, 3 pages" },
  { n: 5,  name: "Courses & Curriculum", status: "COMPLETE", evidence: "/api/courses 401 without token" },
  { n: 6,  name: "CARVAMS Workflow", status: "COMPLETE", evidence: "Unit 2: A->B->Engine->C ADMITTED" },
  { n: 7,  name: "Backup & Recovery", status: "COMPLETE", evidence: "group4-fix1-backup test pass" },
  { n: 8,  name: "Incident & Monitoring", status: "COMPLETE", evidence: "group4-fix2, fix3 test pass" },
  { n: 9,  name: "Audit & Governance", status: "COMPLETE", evidence: "group4-fix4, fix5 test pass" },
  { n: 10, name: "Errors & Rate Limit", status: "COMPLETE", evidence: "group5-fix1, fix2 test pass" },
  { n: 11, name: "Validation & A11y & SEO", status: "COMPLETE", evidence: "group5-fix3, fix4, fix5 test pass" },
  { n: 12, name: "Stage 2 & 3 Verification", status: "COMPLETE", evidence: "stage2, stage3 tests pass 35/35" },
  { n: 13, name: "20 Recommendations", status: "IN_PROGRESS", evidence: "Unit 4 next" },
  { n: 14, name: "5 Groups / 10 Steps Map", status: "IN_PROGRESS", evidence: "Unit 5 next" },
  { n: 15, name: "CARVAMS Persistence", status: "PENDING", evidence: "Unit 6: Prisma, replace in-memory" },
  { n: 16, name: "Final Audit & Release", status: "PENDING", evidence: "Unit 7: FULL re-test + classification" },
];

export async function GET() {
  return NextResponse.json({ ok: true, total: 16, complete: STAGES.filter((s: any) => s.status === "COMPLETE").length, stages: STAGES });
}
