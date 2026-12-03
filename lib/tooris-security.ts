export type Session = { token: string; userId: string; role: string; expiresAt: string; createdAt: string };
export function createSession(userId: string, role: string): Session {
  const token = "tok_"+Date.now()+"_"+Math.random().toString(36).slice(2,10);
  return { token, userId, role, expiresAt: new Date(Date.now()+24*60*60*1000).toISOString(), createdAt: new Date().toISOString() };
}
export function isSessionValid(s: Session): boolean { return new Date(s.expiresAt).getTime() > Date.now(); }
export function canAccess(session: Session | null, allowedRoles: string[]): boolean {
  if(!session) return false;
  if(!isSessionValid(session)) return false;
  return allowedRoles.includes(session.role);
}
export function generateOTP(): string { return String(Math.floor(100000 + Math.random()*900000)); }
export function verifyOTP(input: string, real: string): boolean { return input===real; }
