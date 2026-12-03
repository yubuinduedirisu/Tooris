export type Visibility = "public"|"school"|"class"|"private"|"friends";
export function canSeePost(viewerRole: string, viewerSchool: string | undefined, postSchool: string | undefined, visibility: Visibility): boolean {
  if(visibility==="public") return true;
  if(visibility==="private") return false;
  if(viewerRole==="super" || viewerRole==="higher") return true;
  if(visibility==="school") return viewerSchool===postSchool;
  if(visibility==="class") return viewerSchool===postSchool;
  return false;
}
export function canSeeProfile(viewerId: string, profileUserId: string, isPublic: boolean, isFriend: boolean): boolean {
  if(viewerId===profileUserId) return true;
  if(isPublic) return true;
  return isFriend;
}
