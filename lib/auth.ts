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
