export function canAssignRole(actorRole: string, newRole: string): boolean {
  if(actorRole==="super") return true;
  if(actorRole==="higher" && newRole!=="super" && newRole!=="higher") return true;
  if(actorRole==="admin" && ["teacher","student","parent","guardian","vendor","buyer"].includes(newRole)) return true;
  return false;
}
export function assignRole(userId: string, newRole: string, actorRole: string): { userId: string; role: string } | null {
  if(!canAssignRole(actorRole, newRole)) return null;
  return { userId, role: newRole };
}
export function needsApprovalFor(role: string): boolean { return ["school-owner","business-owner","teacher"].includes(role); }
