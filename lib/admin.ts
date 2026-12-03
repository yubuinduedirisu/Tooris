export function canBanUser(role: string): boolean { return role==="super" || role==="higher"; }
export function canUnbanUser(role: string): boolean { return role==="super" || role==="higher"; }
export function canDeleteAnything(role: string): boolean { return role==="super"; }
export function canViewAllUsers(role: string): boolean { return ["super","higher","admin"].includes(role); }
export function canChangeRole(actorRole: string, targetRole: string): boolean {
  if(actorRole==="super") return true;
  if(actorRole==="higher" && targetRole!=="super") return true;
  return false;
}
export function isProtectedAccount(role: string): boolean { return role==="super"; }
