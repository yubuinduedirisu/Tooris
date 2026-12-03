export function getDashboardFor(role: string): string {
  if(role==="super" || role==="higher") return "/admin";
  if(role==="school-owner" || role==="teacher" || role==="student") return "/school";
  if(role==="business-owner" || role==="vendor" || role==="buyer") return "/marketplace";
  if(role==="parent" || role==="guardian") return "/guardian";
  return "/home";
}
export function getAllowedTabs(role: string): string[] {
  if(role==="super") return ["admin","school","marketplace","chat","social","payments"];
  if(role==="student") return ["school","chat","social"];
  if(role==="teacher") return ["school","chat","social"];
  if(role==="business-owner") return ["marketplace","chat","payments"];
  if(role==="parent" || role==="guardian") return ["school","chat"];
  return ["home","chat"];
}
