export type VerifyStatus = "unverified"|"pending"|"verified"|"rejected";
export function canRequestVerify(role: string): boolean { return ["student","teacher","parent","guardian","business-owner","school-owner"].includes(role); }
export function canApproveVerify(role: string): boolean { return ["super","higher","admin"].includes(role); }
export function needsVerification(role: string): boolean { return role==="business-owner" || role==="school-owner" || role==="teacher"; }
export function isVerified(status: VerifyStatus): boolean { return status==="verified"; }
