import { Business } from "./business";
export type ListingStatus = "draft"|"live"|"sold"|"removed";
export type Listing = { id: string; businessId: string; sellerId: string; title: string; price: number; category: string; description: string; status: ListingStatus; createdAt: string };
export function createListing(businessId: string, sellerId: string, title: string, price: number, category: string, description: string): Listing {
  return { id: "LST-"+Date.now(), businessId, sellerId, title, price, category, description, status: "draft", createdAt: new Date().toISOString() };
}
export function canList(b: Business, role: string): boolean {
  if(b.status!=="approved") return false;
  if(role==="business-owner" || role==="business-admin" || role==="business-employee") return true;
  return false;
}
export function canBuy(buyerRole: string): boolean {
  return ["student","teacher","parent","guardian","staff","admin","business-owner","business-admin","business-employee"].includes(buyerRole);
}
export function canPublish(l: Listing, b: Business): boolean { return b.status==="approved" && l.status==="draft"; }
