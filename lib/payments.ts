export type PaymentStatus = "pending"|"paid"|"failed"|"refunded";
export type Payment = { id: string; payerId: string; receiverId: string; amount: number; purpose: string; status: PaymentStatus; createdAt: string };
export function createPayment(payerId: string, receiverId: string, amount: number, purpose: string): Payment | null {
  if(amount<=0) return null;
  if(payerId===receiverId) return null;
  return { id: "PAY-"+Date.now(), payerId, receiverId, amount, purpose, status: "pending", createdAt: new Date().toISOString() };
}
export function canRefund(p: Payment, role: string): boolean { return p.status==="paid" && ["super","higher","admin"].includes(role); }
export function canViewPayment(p: Payment, userId: string, role: string): boolean {
  if(role==="super" || role==="higher") return true;
  return p.payerId===userId || p.receiverId===userId;
}
