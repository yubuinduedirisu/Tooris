export type Business = { id: string; ownerId: string; name: string; type: string; verified: boolean; schoolCode?: string; createdAt: string };
export function createBusiness(ownerId: string, name: string, type: string): Business {
  return { id: "BIZ-"+Date.now(), ownerId, name, type, verified: false, createdAt: new Date().toISOString() };
}
export function canManageBusiness(role: string, ownerId: string, userId: string): boolean {
  if(userId===ownerId) return true;
  return ["super","higher","admin"].includes(role);
}
export function canVerifyBusiness(role: string): boolean { return ["super","higher","admin"].includes(role); }
