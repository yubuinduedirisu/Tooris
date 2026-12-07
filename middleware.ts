import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
export function middleware(req: NextRequest){
  const protectedPaths = ['/home','/institution','/dashboard','/security','/profile'];
  const isProtected = protectedPaths.some(p=>req.nextUrl.pathname.startsWith(p));
  if(isProtected){
    const session = req.cookies.get('tooris_session');
    if(!session){ return NextResponse.redirect(new URL('/login?reason=auth_required', req.url)); }
  }
  return NextResponse.next();
}
export const config = { matcher: ['/home/:path*','/institution/:path*','/dashboard/:path*','/security/:path*','/profile/:path*'] };
