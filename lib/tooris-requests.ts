export type RoleRequest = { id: string; userId: string; requestedRole: string; status: "pending"|"approved"|"rejected"; createdAt: string };
export function createRoleRequest(userId: string, requestedRole: string): RoleRequest {
  return { id: "REQ-"+Date.now(), userId, requestedRole, status: "pending", createdAt: new Date().toISOString() };
}
export function canApproveRequest(role: string): boolean { return ["super","higher","admin"].includes(role); }
export function approveRequest(r: RoleRequest, approverRole: string): RoleRequest | null {
  if(!canApproveRequest(approverRole)) return null;
  return { ...r, status: "approved" };
}
export function rejectRequest(r: RoleRequest, approverRole: string): RoleRequest | null {
  if(!canApproveRequest(approverRole)) return null;
  return { ...r, status: "rejected" };
}
