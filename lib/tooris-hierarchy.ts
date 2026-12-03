export function getParentRole(role: string): string | null {
  const map: Record<string, string> = { higher: "super", admin: "higher", "school-owner": "admin", "business-owner": "admin", teacher: "school-owner", student: "teacher", vendor: "business-owner", parent: "school-owner", guardian: "school-owner", buyer: "guest" };
  return map[role] ?? null;
}
export function canManage(actor: string, target: string): boolean {
  const level: Record<string, number> = { super: 100, higher: 90, admin: 80, "school-owner": 70, "business-owner": 70, teacher: 60, vendor: 50, parent: 40, guardian: 40, student: 30, buyer: 20, guest: 10 };
  return (level[actor] ?? 0) > (level[target] ?? 0);
}
export function isAdminLevel(role: string): boolean { return ["super","higher","admin"].includes(role); }
