// TOORIS MASTER PLAN - COMPLETE
export type Role = "student" | "teacher" | "parent" | "guardian" | "guarantor" | "staff" | "academic" | "non-academic" | "dept-head" | "institution-admin" | "higher-authority" | "super-authority" | "business-owner" | "business-admin" | "business-employee" | "approved-user";
export type RoleId = Role;
export type PermissionEntry = { label: string; canSee: string[]; cannotSee: string[]; canManage: string[] };
export const ROLES: Record<Role, PermissionEntry> = {
  "student": { label: "Student / Learner", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "teacher": { label: "Teacher", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "parent": { label: "Parent", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "guardian": { label: "Guardian", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "guarantor": { label: "Guarantor", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "staff": { label: "Staff", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "academic": { label: "Academic Staff", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "non-academic": { label: "Non-Academic Staff", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "dept-head": { label: "Dept Head", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "institution-admin": { label: "Institution Admin", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "higher-authority": { label: "Higher Authority", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "super-authority": { label: "Super Authority", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "business-owner": { label: "Business Owner", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "business-admin": { label: "Business Admin", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "business-employee": { label: "Business Employee", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
  "approved-user": { label: "Approved User", canSee: ["Own Profile"], cannotSee: ["Unrelated Students", "Admin"], canManage: ["Own Profile"] },
};
export const VALID_ROLES: Role[] = Object.keys(ROLES) as Role[];
export function canAccess(role: Role, resource: string): boolean { const e = ROLES[role]; if(!e) return false; if(e.cannotSee.includes(resource)) return false; return e.canSee.includes(resource) || e.canSee.includes("Own Profile"); }
export default ROLES;

export async function permissionUserFromDB(u: any = null): Promise<{ id: string; email: string; role: Role } | null> {
  if (!u) return null;
  const role = (u?.role ?? "approved-user") as Role;
  return { id: String(u?.id ?? u?.userId ?? ""), email: String(u?.email ?? ""), role: (ROLES[role] ? role : "approved-user") };
}
export const getSessionUserFromDB = permissionUserFromDB;
export const getSessionUser = permissionUserFromDB;
