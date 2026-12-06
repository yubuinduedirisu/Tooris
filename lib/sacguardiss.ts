const hits = new Map<string, number[]>();
export function checkRateLimit(ip: string, max = 5): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t: any) => now - t < 60000);
  if (arr.length >= max) return false;
  arr.push(now); hits.set(ip, arr); return true;
}
export async function auditEnrollment(prisma: any, data: any) {
  try { await prisma.enrollmentLog.create({ data }); } catch {}
}
export async function logSecurity(prisma: any, data: any) {
  try { await prisma.securityEvent.create({ data }); } catch {}
}
