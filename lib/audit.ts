export type AuditAction = "LOGIN"|"ROLE_CHANGE"|"PERMISSION_CHANGE"|"SUSPEND"|"REVOKE"|"CREATE"|"EDIT"|"APPROVE"|"ACCESS_DENIED";
export type AuditLog = { id: string; actorId: string; actorRole: string; action: AuditAction; targetId?: string; detail: string; at: string };
export function createAudit(actorId: string, actorRole: string, action: AuditAction, detail: string, targetId?: string): AuditLog {
  return { id: "AUD-"+Date.now(), actorId, actorRole, action, targetId, detail, at: new Date().toISOString() };
}
export function saveAudit(log: AuditLog): AuditLog[] {
  const key = "tooris_audit";
  const prev: AuditLog[] = JSON.parse(localStorage.getItem(key) || "[]");
  const next = [log, ...prev].slice(0, 500);
  localStorage.setItem(key, JSON.stringify(next));
  return next;
}
export function getAudit(): AuditLog[] { return JSON.parse(localStorage.getItem("tooris_audit") || "[]"); }
