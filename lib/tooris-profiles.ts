export type Profile = { userId: string; displayName: string; bio: string; avatar: string; schoolCode?: string; isPublic: boolean };
export function createProfile(userId: string, displayName: string): Profile {
  return { userId, displayName, bio: "", avatar: "", isPublic: true };
}
export function canEditProfile(profile: Profile, userId: string, role: string): boolean {
  if(profile.userId===userId) return true;
  return role==="super" || role==="higher" || role==="admin";
}
export function getPublicProfile(p: Profile): Partial<Profile> {
  if(!p.isPublic) return { userId: p.userId, displayName: p.displayName, isPublic: false };
  return p;
}
