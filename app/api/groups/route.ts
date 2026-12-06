import { NextResponse } from "next/server";
const GROUPS = [
  { group: 1, name: "Security & Workflow", steps: ["G1-Step1 CARVAMS A-B-Engine-C", "G1-Step2 Correction Loop"], status: "COMPLETE" },
  { group: 2, name: "Auth & API & UX", steps: ["G2-Step3 401 Auth", "G2-Step4 Gateway + 3 Faces"], status: "COMPLETE" },
  { group: 3, name: "Workflow Completion", steps: ["G3-Step5 Status Tracking", "G3-Step6 Admission + Registration Link"], status: "COMPLETE" },
  { group: 4, name: "Ops & Governance", steps: ["G4-Step7 Backup/Monitor/Incident", "G4-Step8 Audit/Governance"], status: "COMPLETE" },
  { group: 5, name: "Quality & Data", steps: ["G5-Step9 Error/RateLimit/Validation/A11y/SEO", "G5-Step10 Persistence (Unit 6)"], status: "IN_PROGRESS" },
];
export async function GET() {
  return NextResponse.json({ ok: true, totalGroups: 5, totalSteps: 10, completeGroups: 4, groups: GROUPS });
}
