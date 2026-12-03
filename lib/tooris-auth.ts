export type AuthUser = { id: string; email: string; passwordHash: string; role: string; verified: boolean; createdAt: string };
export function hashPassword(password: string): string {
  let h = 0;
  for(let i=0;i<password.length;i++){ h = (h*31 + password.charCodeAt(i)) >>> 0; }
  return "hash_"+h.toString(16)+"_"+password.length;
}
export function verifyPassword(password: string, hash: string): boolean { return hashPassword(password)===hash; }
export function isStrongPassword(password: string): boolean { return password.length>=8 && /[A-Z]/.test(password) && /[0-9]/.test(password); }
export function isValidEmail(email: string): boolean { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
export function createUser(email: string, password: string, role: string): AuthUser | null {
  if(!isValidEmail(email)) return null;
  if(!isStrongPassword(password)) return null;
  return { id: "USR-"+Date.now(), email, passwordHash: hashPassword(password), role, verified: false, createdAt: new Date().toISOString() };
}
