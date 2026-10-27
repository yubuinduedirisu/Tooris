export const authConfig = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: []
};

export function getUserRole(user: any) {
  return user?.role ?? "STUDENT";
}

export function isAdmin(role: string) {
  return role === "INSTITUTION_ADMIN" || role === "SUPER_ADMIN";
}
