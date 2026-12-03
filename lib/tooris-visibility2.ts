export function canSeeListing(viewerRole: string, listingSchool: string | undefined, viewerSchool: string | undefined, isPublic: boolean): boolean {
  if(isPublic) return true;
  if(viewerRole==="super" || viewerRole==="higher") return true;
  return listingSchool===viewerSchool;
}
export function canSeeBusiness(viewerRole: string, isVerified: boolean, isPublic: boolean): boolean {
  if(isPublic) return true;
  if(viewerRole==="super" || viewerRole==="higher" || viewerRole==="admin") return true;
  return isVerified;
}
export function canSeeClass(viewerSchool: string | undefined, classSchool: string, viewerRole: string): boolean {
  if(viewerRole==="super" || viewerRole==="higher") return true;
  return viewerSchool===classSchool;
}
