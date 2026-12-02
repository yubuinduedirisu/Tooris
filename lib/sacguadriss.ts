import jwt from "jsonwebtoken";
import crypto from "crypto";
export const FACES = ["ADMIN","BUSINESS","ORDINARY"] as const;
export function faceForRole(role: string) { if (["SUPER_ADMIN","ADMIN","INSTITUTION_ADMIN"].includes(role)) return "ADMIN"; if (["TEACHER","STAFF"].includes(role)) return "BUSINESS"; return "ORDINARY"; }
export function gatewayToken(userId: string, face: string) { return jwt.sign({ userId, face, gateway: true, exp: Math.floor(Date.now()/1000) + 8*60*60 }, process.env.JWT_SECRET!); }
export function verifyGateway(token: string) { try { const d: any = jwt.verify(token, process.env.JWT_SECRET!); if (!d.gateway) return null; return d; } catch { return null; } }
export function matchInstitution(userInstitution: string | null, inputInstitution: string) { if (!userInstitution || !inputInstitution) return false; return userInstitution.trim().toLowerCase() === inputInstitution.trim().toLowerCase(); }
export function matchRegNumber(stored: string | null, input: string) { if (!stored || !input) return false; return stored.trim().toLowerCase() === input.trim().toLowerCase(); }
export function secondAuthRequired(face: string) { return true; }
export function auditEntry(userId: string | null, action: string, details: string) { return { userId, action, details, createdAt: new Date() }; }
