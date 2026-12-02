// TOORIS Founder Auth - Password is NEVER in code. It comes from Vercel Env.
import { ROLES, type RoleId } from "./roles";
export function getFounderEmail(){ return process.env.TOORIS_FOUNDER_EMAIL || ""; }
export function checkFounderLogin(email: string, password: string): RoleId | null {
  const founderEmail = process.env.TOORIS_FOUNDER_EMAIL;
  const founderPass = process.env.TOORIS_FOUNDER_PASSWORD;
  if(!founderEmail || !founderPass) return null;
  if(email.trim().toLowerCase() === founderEmail.trim().toLowerCase() && password === founderPass){
    return "founder";
  }
  return null;
}
export function getRoleTitle(role: RoleId){ return ROLES[role].title; }

// --- Restored for existing TOORIS pages (my-courses, admin/security, etc) ---
export type CurrentUser = { id?: string; email?: string; role?: string; name?: string } | null;
export async function getCurrentUser(): Promise<CurrentUser> { return null; }
export function isSecurity(user: any): boolean { return user?.role === "security" || user?.role === "founder" || user?.role === "super_authority"; }
export function isAdmin(user: any): boolean { return ["founder","super_authority","system_admin","platform_admin","institution_admin"].includes(user?.role); }
export function requireAuth(user: any){ return user; }
