import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const { pathname } = req.nextUrl;

    // Admin routes: require SUPER_ADMIN, ADMIN, or EDITOR role
    if (pathname.startsWith("/admin")) {
      if (token?.role !== "SUPER_ADMIN" && token?.role !== "ADMIN" && token?.role !== "EDITOR") {
        return NextResponse.redirect(new URL("/auth/login?error=unauthorized", req.url));
      }
    }

    // Client portal routes: require any authenticated user
    if (pathname.startsWith("/portal")) {
      if (!token) {
        return NextResponse.redirect(new URL("/auth/login", req.url));
      }
    }

    // Employee portal routes: require EMPLOYEE, ADMIN, or SUPER_ADMIN role
    if (pathname.startsWith("/employee")) {
      if (!["EMPLOYEE", "ADMIN", "SUPER_ADMIN"].includes((token?.role as string) || "")) {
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
  matcher: ["/admin/:path*", "/portal/:path*", "/employee/:path*"],
};
