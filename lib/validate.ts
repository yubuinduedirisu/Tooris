export function isSafeString(v: unknown, max = 500): boolean {
  return typeof v === "string" && v.trim().length > 0 && v.length <= max;
}
export function sanitizeString(v: string, max = 500): string {
  return v.trim().slice(0, max).replace(/[<>]/g, "");
}
export function validateIncident(body: any) {
  if (!isSafeString(body?.title, 200)) return { ok: false, message: "title required" };
  return { ok: true };
}
export function validateGovernance(body: any) {
  if (!isSafeString(body?.decision, 200)) return { ok: false, message: "decision required" };
  if (!isSafeString(body?.approver, 200)) return { ok: false, message: "approver required - human oversight" };
  return { ok: true };
}

export function requireFields(body: any, fields: string[]) {
  for (const f of fields) {
    if (!body?.[f]) return f + " is required";
export function requireFields(body: any, fields: string[]): string | null {
  if (!body || typeof body !== "object") return "body required";
  for (const f of fields) {
    if (body[f] === undefined || body[f] === null || body[f] === "") return `${f} required`;
  }
  return null;
}
