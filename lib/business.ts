export type BusinessType = "school"|"shop"|"service"|"vendor"|"other";
export type BusinessStatus = "pending"|"approved"|"suspended"|"rejected";
export type Business = { id: string; ownerId: string; name: string; type: BusinessType; description: string; status: BusinessStatus; createdAt: string; schoolCode?: string };
export function createBusiness(ownerId: string, name: string, type: BusinessType, description: string, schoolCode?: string): Business {
  return { id: "BIZ-"+Date.now(), ownerId, name, type, description, status: "pending", createdAt: new Date().toISOString(), schoolCode };
}
export function canManageBusiness(role: string, ownerId: string, userId: string): boolean {
  if(role==="super") return true;
  if(role==="business-owner" && ownerId===userId) return true;
  if(role==="business-admin") return true;
  return false;
}
export function isBusinessActive(b: Business): boolean { return b.status==="approved"; }
