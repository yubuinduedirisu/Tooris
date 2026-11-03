export enum AuthorityLevel {
  FOUNDER = "FOUNDER",
  ADMIN = "ADMIN",
  MANAGER = "MANAGER",
  STAFF = "STAFF",
}
const RANK: Record<string, number> = {
  FOUNDER: 100,
  ADMIN: 80,
  MANAGER: 50,
  STAFF: 10,
};
export function canInvite(inviterLevel: string, targetLevel: string): boolean {
  return (RANK[inviterLevel] || 0) > (RANK[targetLevel] || 0);
}
