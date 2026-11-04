import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
type UserPayload = { id: string; email: string; role: string };
export async function getCurrentUser(): Promise<UserPayload | null> {
  try {
    const c = await cookies();
    const token = c.get("token")?.value;
    if (!token) return null;
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as UserPayload;
    return { id: decoded.id, email: decoded.email, role: decoded.role };
  } catch {
    return null;
  }
}
export function isSupreme(r: string) { return r === "SUPREME_AUTHORITY"; }
export function isSecurity(r: string) { return r === "SECURITY_AGENT" || r === "SUPREME_AUTHORITY"; }
