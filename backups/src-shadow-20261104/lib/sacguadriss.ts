const rateLimitMap = new Map<string, { count: number, time: number }>();

export function checkRateLimit(ip: string, limit = 5) {
  const now = Date.now();
    const entry = rateLimitMap.get(ip);
      if (!entry || now - entry.time > 60000) {
          rateLimitMap.set(ip, { count: 1, time: now });
              return true;
                }
                  entry.count++;
                    if (entry.count > limit) return false;
                      return true;
                      }

                      export function auditLog(action: string, detail: any) {
                        console.log(`[SACGUARDISS AUDIT] ${action}:`, JSON.stringify(detail));
                        }