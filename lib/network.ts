export type Role = "STUDENT" | "TEACHER" | "PARENT" | "GUARDIAN" | "INSTITUTION" | "ADMIN";
export function canAccess(role: Role, target: Role) {
  if (role === "ADMIN") return true;
  if (role === "INSTITUTION") return true;
  if (role === "PARENT" || role === "GUARDIAN") return target === "STUDENT";
  if (role === "TEACHER") return target === "STUDENT";
  return role === target;
}
