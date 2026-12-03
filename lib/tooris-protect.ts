export type Attempt = { count: number; lastTry: number; blockedUntil: number };
export function checkLoginAttempt(a: Attempt): boolean { return Date.now() < a.blockedUntil ? false : true; }
export function recordFailedLogin(a: Attempt): Attempt {
  const count = a.count + 1;
  if(count>=5) return { count, lastTry: Date.now(), blockedUntil: Date.now()+15*60*1000 };
  return { count, lastTry: Date.now(), blockedUntil: 0 };
}
export function sanitizeInput(text: string): string { return text.replace(/[<>"'`;]/g,"").trim(); }
export function isSafeText(text: string): boolean { return !/<script|SELECT|DROP|DELETE/i.test(text); }
