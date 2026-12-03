export type Order = { id: string; buyerId: string; listingId: string; qty: number; total: number; status: "pending"|"paid"|"shipped"|"delivered"|"cancelled"; createdAt: string };
export function createOrder(buyerId: string, listingId: string, qty: number, price: number): Order | null {
  if(qty <= 0) return null;
  return { id: "ORD-"+Date.now(), buyerId, listingId, qty, total: price*qty, status: "pending", createdAt: new Date().toISOString() };
}
export function canViewOrder(order: Order, userId: string, role: string): boolean {
  if(order.buyerId===userId) return true;
  return ["super","higher","admin"].includes(role);
}
export function updateOrderStatus(o: Order, status: Order["status"]): Order { return { ...o, status }; }
