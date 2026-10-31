import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = ["/login", "/api/auth/login", "/api/auth/register"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("token")?.value;

  const isPublic = PUBLIC_PATHS.some(p => pathname.startsWith(p));

  // If not logged in and trying to access protected page -> redirect to login
  if (!token && !isPublic && (pathname.startsWith("/courses") || pathname.startsWith("/dashboard"))) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // If logged in and trying to visit login -> redirect to courses
  if (token && pathname === "/login") {
    return NextResponse.redirect(new URL("/courses", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/courses/:path*", "/dashboard/:path*", "/api/courses/:path*"],
};
