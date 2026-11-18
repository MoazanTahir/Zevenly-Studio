import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  if (pathname.startsWith("/admin")) {
    const secretGate = process.env.ADMIN_ACCESS_KEY;
    const providedKey = searchParams.get("key");
    const hasUnlockCookie = req.cookies.get("zv_gate")?.value === secretGate;
    const hasSessionCookie = Boolean(req.cookies.get("zevenly_admin_session")?.value);

    // If secret gate is configured, require either ?key=SECRET, unlock cookie, or active admin session
    if (secretGate && providedKey !== secretGate && !hasUnlockCookie && !hasSessionCookie) {
      return NextResponse.rewrite(new URL("/404", req.url));
    }

    // If accessed with valid ?key=, set HttpOnly gate cookie and strip key from URL
    if (secretGate && providedKey === secretGate) {
      const cleanUrl = req.nextUrl.clone();
      cleanUrl.searchParams.delete("key");
      const res = NextResponse.redirect(cleanUrl);
      res.cookies.set("zv_gate", secretGate, {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        path: "/admin",
        maxAge: 60 * 60 * 12, // 12 hours
      });
      return res;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};