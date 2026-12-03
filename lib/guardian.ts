export type GuardianLink = { id: string; guardianId: string; studentId: string; schoolCode: string; verified: boolean; createdAt: string };
export function linkGuardian(guardianId: string, studentId: string, schoolCode: string): GuardianLink {
  return { id: "GRD-"+Date.now(), guardianId, studentId, schoolCode, verified: false, createdAt: new Date().toISOString() };
}
export function canLinkGuardian(role: string): boolean { return ["super","higher","admin","school-owner","guardian","parent"].includes(role); }
export function canViewStudent(link: GuardianLink, userId: string, role: string): boolean {
  if(role==="super" || role==="higher") return true;
  if(link.guardianId===userId) return true;
  if(link.studentId===userId) return true;
  return false;
}
export function verifyGuardianLink(link: GuardianLink, role: string): GuardianLink {
  if(["super","higher","admin","school-owner"].includes(role)) return { ...link, verified: true };
  return link;
}
