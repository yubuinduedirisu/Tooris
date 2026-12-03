export type Listing = { id: string; businessId: string; title: string; price: number; stock: number; isPublic: boolean; createdAt: string };
export function createListing(businessId: string, title: string, price: number, stock: number): Listing | null {
  if(price < 0 || stock < 0) return null;
  return { id: "LST-"+Date.now(), businessId, title, price, stock, isPublic: true, createdAt: new Date().toISOString() };
}
export function canBuy(role: string): boolean { return role!=="guest"; }
export function isInStock(l: Listing): boolean { return l.stock > 0; }
export function calcTotal(price: number, qty: number): number { return price * qty; }
