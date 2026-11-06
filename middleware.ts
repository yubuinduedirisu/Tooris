import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const PROTECTED = ["/dashboard", "/courses", "/my-courses", "/guardian", "/admin", "/compliance", "/first-board", "/consent"];
const PUBLIC = ["/", "/login", "/register", "/gateway", "/api/gateway", "/api/auth"];

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtected = PROTECTED.some(p => path === p || path.startsWith(p + "/"));
  const isApiProtected = path.startsWith("/api/") && !PUBLIC.some(p => path.startsWith(p));
  if (!isProtected && !isApiProtected) return NextResponse.next();

  const pass = req.cookies.get("gateway_pass")?.value;
  if (!pass) {
    if (path.startsWith("/api/")) return NextResponse.json({ success: false, error: "Gateway required" }, { status: 401 });
    const url = req.nextUrl.clone(); url.pathname = "/gateway"; return NextResponse.redirect(url);
  }
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
    await jwtVerify(pass, secret);
    return NextResponse.next();
  } catch {
    if (path.startsWith("/api/")) return NextResponse.json({ success: false, error: "Invalid gateway pass" }, { status: 401 });
    const url = req.nextUrl.clone(); url.pathname = "/gateway"; return NextResponse.redirect(url);
  }
}

export const config = { matcher: ["/dashboard/:path*", "/courses/:path*", "/my-courses/:path*", "/guardian/:path*", "/admin/:path*", "/compliance/:path*", "/first-board/:path*", "/consent/:path*", "/api/:path*"] };
