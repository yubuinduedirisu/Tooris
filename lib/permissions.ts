import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { prisma } from "./prisma";
export type Role = "STUDENT" | "TEACHER" | "FOUNDER" | "SECURITY_AGENT" | "SUPREME_AUTHORITY";
export const VALID_ROLES: Role[] = ["STUDENT","TEACHER","FOUNDER","SECURITY_AGENT","SUPREME_AUTHORITY"];
export function hasRole(userRole: string | null | undefined, allowed: Role[]): boolean {
  if (!userRole) return false;
  return allowed.includes(userRole as Role);
}
export function getSessionUser(): { id: string; email: string; role: Role } | null {
  try {
    const token = cookies().get("token")?.value;
    if (!token) return null;
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    if (!decoded?.id || !decoded?.role) return null;
    return { id: decoded.id, email: decoded.email, role: decoded.role as Role };
  } catch { return null; }
}
export async function getSessionUserFromDB() {
  const s = getSessionUser();
  if (!s) return null;
  const db = await prisma.user.findUnique({ where: { id: s.id } });
  if (!db) return null;
  return { id: db.id, email: db.email, role: db.role as Role };
}
