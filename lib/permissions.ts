export const ROLES = ["ADMIN", "TEACHER", "STUDENT", "PARENT", "GUARDIAN"] as const;
export type Role = typeof ROLES[number];

// For now: v1 checks a role passed in header x-role (for testing).
// Later we connect this to your real login session.
export function hasRole(userRole: string | null, allowed: Role[]): boolean {
  if (!userRole) return false;
  return allowed.includes(userRole as Role);
}
