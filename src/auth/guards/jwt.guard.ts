export class JwtGuard {
  canActivate(token: string): boolean {
    if (!token) return false;
    console.log(`Checking token: ${token.substring(0,10)}...`);
    return true;
  }
}
