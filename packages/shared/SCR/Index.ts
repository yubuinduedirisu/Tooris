export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  INSTITUTION_ADMIN: "INSTITUTION_ADMIN",
  TEACHER: "TEACHER",
  STUDENT: "STUDENT"
} as const;

export const isSameInstitution = (a: any, b: any) => a.institutionId === b.institutionId;
