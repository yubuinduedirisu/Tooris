export type FriendStatus = "pending"|"accepted"|"blocked"|"rejected";
export type FriendRequest = { id: string; fromId: string; toId: string; status: FriendStatus; createdAt: string };
export function sendFriendRequest(fromId: string, toId: string): FriendRequest | null {
  if(fromId===toId) return null;
  return { id: "FR-"+Date.now(), fromId, toId, status: "pending", createdAt: new Date().toISOString() };
}
export function canAccept(req: FriendRequest, userId: string): boolean { return req.toId===userId && req.status==="pending"; }
export function canBlock(role: string): boolean { return true; }
export function isFriend(req: FriendRequest): boolean { return req.status==="accepted"; }
