import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { normalizeRole } from "./roles";

// SERVER-ONLY - Never trust localStorage, never trust client role
export async function requireRole(allowed: string[]) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return { ok: false, status: 401, error: "Unauthorized", user: null as any };
  try {
    const d: any = jwt.verify(token, process.env.JWT_SECRET!);
    const role = normalizeRole(d.role);
    if (!allowed.map(normalizeRole).includes(role)) {
      return { ok: false, status: 403, error: "Forbidden", user: null as any };
    }
    return { ok: true, status: 200, error: "", user: { ...d, role } };
  } catch { return { ok: false, status: 401, error: "Unauthorized", user: null as any }; }
}
export const SUPREME_ONLY = ["founder", "super_authority"];
export const ADMIN_ONLY = ["founder", "super_authority", "system_admin", "platform_admin"];
