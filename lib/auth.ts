import { cookies } from "next/headers";
export function getCurrentUser() {
  try {
    const c = cookies();
    const v = c.get("tooris_user")?.value;
    if (!v) return null;
    try { return JSON.parse(decodeURIComponent(v)); } catch { return JSON.parse(v); }
  } catch { return null; }
}
export function isSupreme(r: string) { return r === "SUPREME_AUTHORITY"; }
export function isSecurity(r: string) { return r === "SECURITY_AGENT" || r === "SUPREME_AUTHORITY"; }
