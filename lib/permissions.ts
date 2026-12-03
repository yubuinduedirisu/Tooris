export type Role = "student"|"teacher"|"parent"|"guardian"|"guarantor"|"staff"|"dept-head"|"admin"|"higher"|"super"|"business-owner"|"business-admin"|"business-employee";
export const ROLES: Role[] = ["student","teacher","parent","guardian","guarantor","staff","dept-head","admin","higher","super","business-owner","business-admin","business-employee"];
export const CAN_SEE: Record<Role, string[]> = {
  student: ["own-profile","own-school","own-classes","own-subjects","own-results","own-attendance","announcements","marketplace"],
  teacher: ["own-profile","assigned-schools","assigned-classes","assigned-students","own-subjects","announcements","marketplace"],
  parent: ["own-profile","verified-children","child-attendance","child-results","announcements","marketplace"],
  guardian: ["own-profile","verified-wards","ward-progress","announcements","marketplace"],
  guarantor: ["own-profile","verified-relationship","authorised-info","notifications","marketplace"],
  staff: ["own-profile","assigned-school","assigned-department","assigned-duties","announcements","marketplace"],
  "dept-head": ["own-profile","own-school","own-department","dept-staff","dept-students","dept-reports","marketplace"],
  admin: ["own-profile","own-school","school-users","departments","school-reports","school-settings","announcements","marketplace"],
  higher: ["own-profile","assigned-institutions","institution-admins","institution-reports","oversight","marketplace"],
  super: ["own-profile","all-institutions","all-reports","platform-oversight","governance","marketplace"],
  "business-owner": ["own-profile","own-business","business-staff","own-listings","business-reports","marketplace"],
  "business-admin": ["own-profile","assigned-business","assigned-duties","business-records","marketplace"],
  "business-employee": ["own-profile","assigned-business","assigned-duties","marketplace"],
};
export const CANNOT_SEE: Record<Role, string[]> = {
  student: ["other-students","other-schools","admin-dashboard","staff-info","higher-area"],
  teacher: ["unassigned-classes","unrelated-records","admin-info","other-schools-private"],
  parent: ["unrelated-students","unverified-relationship","admin-area","other-families"],
  guardian: ["unrelated-students","admin-area","other-families"],
  guarantor: ["unrelated-students","unrelated-schools","admin-area"],
  staff: ["unrelated-departments","admin-area","other-schools"],
  "dept-head": ["unrelated-departments","other-schools","super-area"],
  admin: ["other-schools-private","higher-controls","super-controls","platform-admin"],
  higher: ["unassigned-institutions","super-controls"],
  super: ["private-data-beyond-policy"],
  "business-owner": ["other-business-private"],
  "business-admin": ["other-business-private","owner-controls"],
  "business-employee": ["other-business-private","owner-controls","admin-controls"],
};
export function canAccess(role: Role, what: string): boolean {
  if (CANNOT_SEE[role]?.includes(what)) return false;
  return CAN_SEE[role]?.includes(what) || false;
}
export function isHigherRole(role: Role): boolean { return ["admin","higher","super"].includes(role); }

// --- FIX FOR OLD CODE ---
export const VALID_ROLES = ROLES;
export type SessionUser = { id: string; name: string; email?: string; role: Role; schoolCode?: string; verified?: boolean };
export function getSessionUserFromRequest(req: any): SessionUser | null {
  try {
    const auth = req?.headers?.get?.("cookie") || "";
    return null;
  } catch { return null; }
}

// --- FIX 2: For /api/v1/me ---
export async function getSessionUserFromDB(): Promise<SessionUser | null> {
  return null;
}
