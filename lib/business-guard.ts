import { Business } from "./business";
export function canApproveBusiness(role: string): boolean { return role==="super" || role==="higher" || role==="admin"; }
export function canSuspendBusiness(role: string): boolean { return role==="super" || role==="higher" || role==="admin"; }
export function canViewBusiness(role: string, b: Business, userId: string): boolean {
  if(role==="super" || role==="higher") return true;
  if(b.ownerId===userId) return true;
  if(b.status==="approved") return true;
  return false;
}
export function noSelfApprove(actorId: string, ownerId: string): boolean { return actorId!==ownerId; }
