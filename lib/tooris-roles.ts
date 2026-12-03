export const ALL_ROLES = ["super","higher","admin","school-owner","business-owner","teacher","student","parent","guardian","vendor","buyer","guest"] as const;
export type Role = typeof ALL_ROLES[number];
export function isValidRole(role: string): boolean { return (ALL_ROLES as readonly string[]).includes(role); }
export function getRoleLevel(role: string): number {
  const levels: Record<string, number> = { super: 100, higher: 90, admin: 80, "school-owner": 70, "business-owner": 70, teacher: 60, vendor: 50, parent: 40, guardian: 40, student: 30, buyer: 20, guest: 10 };
  return levels[role] ?? 0;
}
export function isHigherRole(a: string, b: string): boolean { return getRoleLevel(a) > getRoleLevel(b); }
