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
    if (body?.[f] === undefined || body?.[f] === null || body?.[f] === '') {
      throw new Error(`Missing field: ${f}`);
    }
  }
  return body;
}
