import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { ADMIN_PANEL_ROLES, EMPLOYEE_PORTAL_ROLES } from "@/lib/role-groups";

const UNSAFE_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/**
 * Defense-in-depth CSRF check: for state-changing API requests, verify the
 * Origin (or Referer) header matches this site's own origin. NextAuth's
 * SameSite=Lax session cookie already blocks most cross-site cookie-bearing
 * requests; this catches the remaining edge cases.
 */
function isSameOriginApiMutation(req: Request & { nextUrl: URL }) {
  if (!req.nextUrl.pathname.startsWith("/api/")) return true;
  if (req.nextUrl.pathname.startsWith("/api/auth/")) return true; // NextAuth handles its own CSRF
  if (!UNSAFE_METHODS.has(req.method)) return true;

  const origin = req.headers.get("origin") || req.headers.get("referer");
  if (!origin) return true; // same-origin server-to-server / non-browser calls have no Origin header

  try {
    const originHost = new URL(origin).host;
    return originHost === req.nextUrl.host;
  } catch {
    return false;
  }
}

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const { pathname } = req.nextUrl;

    if (!isSameOriginApiMutation(req)) {
      return NextResponse.json({ error: "Cross-origin request blocked." }, { status: 403 });
    }

    // Admin routes: page-level gate only. Fine-grained per-module authorization
    // (which admin pages/APIs a given role may actually use) is enforced
    // server-side via requirePermission() in each API route — see src/lib/permissions.ts.
    if (pathname.startsWith("/admin")) {
      if (!(ADMIN_PANEL_ROLES as string[]).includes((token?.role as string) || "")) {
        return NextResponse.redirect(new URL("/auth/login?error=unauthorized", req.url));
      }
    }

    // Client portal routes: require any authenticated user
    if (pathname.startsWith("/portal")) {
      if (!token) {
        return NextResponse.redirect(new URL("/auth/login", req.url));
      }
    }

    // Employee portal routes: require EMPLOYEE, INTERN, or any admin/management role
    if (pathname.startsWith("/employee")) {
      if (!(EMPLOYEE_PORTAL_ROLES as string[]).includes((token?.role as string) || "")) {
        return NextResponse.redirect(new URL("/auth/login?error=unauthorized", req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        // Allow auth pages without token
        if (pathname.startsWith("/auth")) return true;
        // Protected routes need token
        if (pathname.startsWith("/admin") || pathname.startsWith("/portal") || pathname.startsWith("/employee")) {
          return !!token;
        }
        // All other routes are public
        return true;
      },
    },
  }
);

export const config = {
  matcher: ["/admin/:path*", "/portal/:path*", "/employee/:path*", "/api/:path*"],
};
