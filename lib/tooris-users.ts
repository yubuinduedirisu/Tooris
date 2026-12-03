export type ToorisUser = { id: string; name: string; email: string; role: string; schoolCode?: string; businessId?: string; createdAt: string };
export function createToorisUser(name: string, email: string, role: string): ToorisUser {
  return { id: "TU-"+Date.now(), name, email, role, createdAt: new Date().toISOString() };
}
export function isStudent(u: ToorisUser): boolean { return u.role==="student"; }
export function isTeacher(u: ToorisUser): boolean { return u.role==="teacher"; }
export function isBusinessUser(u: ToorisUser): boolean { return u.role==="business-owner" || u.role==="vendor" || u.role==="buyer"; }
export function isSchoolUser(u: ToorisUser): boolean { return u.role==="school-owner" || u.role==="teacher" || u.role==="student" || u.role==="parent" || u.role==="guardian"; }
