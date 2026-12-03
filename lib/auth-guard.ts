import { Role, canAccess } from "./permissions";
export type UserSession = { id: string; name: string; role: Role; schoolCode?: string; institutionId?: string; verified: boolean; suspended: boolean; expiresAt?: string };
export function isSuspended(u: UserSession): boolean { return u.suspended === true; }
export function isExpired(u: UserSession): boolean { if(!u.expiresAt) return false; return new Date(u.expiresAt).getTime() < Date.now(); }
export function canUserSee(u: UserSession, what: string): boolean {
  if(!u.verified) return false;
  if(isSuspended(u)) return false;
  if(isExpired(u)) return false;
  return canAccess(u.role, what);
}
export function canEnterSchool(u: UserSession, schoolCode: string): boolean {
  if(!canUserSee(u, "own-school") && !canUserSee(u, "assigned-schools") && u.role!=="super" && u.role!=="higher") return false;
  if(u.role==="super") return true;
  if(u.role==="higher") return true;
  return u.schoolCode === schoolCode;
}
export function noSelfPromote(currentRole: Role, newRole: Role): boolean {
  if(currentRole===newRole) return true;
  if(currentRole==="super") return true;
  if(currentRole==="higher" && newRole!=="super") return true;
  if(currentRole==="admin" && ["student","teacher","parent","guardian","staff"].includes(newRole)) return true;
  return false;
}
