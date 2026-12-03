export type AuditLog = { id: string; actorId: string; actorRole: string; action: string; targetId: string; oldValue: string; newValue: string; createdAt: string };
export function logAction(actorId: string, actorRole: string, action: string, targetId: string, oldValue: string, newValue: string): AuditLog {
  return { id: "AUD-"+Date.now(), actorId, actorRole, action, targetId, oldValue, newValue, createdAt: new Date().toISOString() };
}
export function canViewAudit(role: string): boolean { return ["super","higher","admin"].includes(role); }
export function formatAudit(l: AuditLog): string { return `${l.createdAt} | ${l.actorRole} ${l.actorId} ${l.action} ${l.targetId} ${l.oldValue} -> ${l.newValue}`; }
