import crypto from "crypto";
const attempts = new Map<string, { count: number; resetAt: number }>();
export function rateLimit(key: string, max = 5, windowMs = 15*60*1000): boolean {
  const now = Date.now();
  const r = attempts.get(key);
  if (!r || now > r.resetAt) { attempts.set(key, { count: 1, resetAt: now + windowMs }); return true; }
  r.count++;
  if (r.count > max) return false;
  return true;
}
export function generateAccessCode(): string {
  return String(crypto.randomInt(100000, 999999));
}
export function generateToken(): string {
  return crypto.randomBytes(32).toString("hex");
}
export function generateMfaCode(secret: string): string {
  const counter = Math.floor(Date.now() / 30000);
  const h = crypto.createHmac("sha1", secret).update(Buffer.from(String(counter))).digest();
  const o = h[h.length-1] & 0xf;
  const code = ((h[o]&0x7f)<<24 | (h[o+1]&0xff)<<16 | (h[o+2]&0xff)<<8 | (h[o+3]&0xff)) % 1000000;
  return String(code).padStart(6, "0");
}
