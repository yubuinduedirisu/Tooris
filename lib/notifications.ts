export type NotifType = "friend"|"chat"|"payment"|"school"|"business"|"system";
export type Notification = { id: string; userId: string; type: NotifType; title: string; message: string; read: boolean; createdAt: string };
export function createNotification(userId: string, type: NotifType, title: string, message: string): Notification {
  return { id: "NTF-"+Date.now(), userId, type, title, message, read: false, createdAt: new Date().toISOString() };
}
export function markRead(n: Notification, userId: string): Notification {
  if(n.userId!==userId) return n;
  return { ...n, read: true };
}
export function canSendNotif(role: string): boolean { return true; }
