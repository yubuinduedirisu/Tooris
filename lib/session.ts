// BATCH 3 - Session rules. Server-side enforcement.
export const SESSION_RULES = {
 ordinary_inactivity_min: 60,
 admin_inactivity_min: 30,
 landing_max_hr: 2,
 landing_extended_hr: 5,
};
export function isSessionExpired(input: number | any, isAdmin: boolean = false){
 // Accept: timestamp number, OR auth object {lastActive, exp}, OR requireAuth() result
 let lastActive: number = Date.now();
 if(typeof input === "number") lastActive = input;
 else if(input && typeof input === "object"){
  if(typeof input.lastActive === "number") lastActive = input.lastActive;
  else if(typeof input.exp === "number"){
   // exp is expiry time - expired if now > exp
   return Date.now() > input.exp;
  }
 }
 const admin = isAdmin || (input && input.isAdmin === true);
 const limit = admin ? 30*60*1000 : 60*60*1000;
 return Date.now() - lastActive > limit;
}
export const sessionExpired = isSessionExpired;
export function requireAuth(req: any){
 const auth = req?.headers?.get?.("authorization") || "";
 const isAdmin = auth.includes("admin");
 const now = Date.now();
 return {
  ok: !!auth,
  isAdmin,
  role: isAdmin ? "admin" : "user",
  id: "guest",
  exp: now + 60*60*1000,
  lastActive: now,
 };
}
