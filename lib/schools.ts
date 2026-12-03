// TOORIS - WHOLE Platform - Owner: Mamerika
// Each school has its own Code - Science School is Test No.1
export const SCHOOLS: Record<string, { name: string; owner: string }> = {
  "1F2n3s4b5b6": { name: "Science School", owner: "Mamerika" },
  "GRACE2026": { name: "Grace School", owner: "Grace Owner" },
};

export function getSchoolByCode(code: string) {
  return SCHOOLS[code] || null;
}
