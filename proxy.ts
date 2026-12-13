
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!,
    ) as jwt.JwtPayload & { role?: string; email?: string };

    const pathname = request.nextUrl.pathname;

    // Admin routes
    if (pathname.startsWith("/admin") && decoded.role?.toLowerCase() !== "admin") {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }

    // Employee routes
    if (pathname.startsWith("/employee") && decoded.role?.toLowerCase() !== "employee") {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }

    return NextResponse.next();

  } catch {
    const response = NextResponse.redirect(
      new URL("/login", request.url)
    );

    response.cookies.delete("token");

    return response;
  }
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/emp/:path*",
    "/api/emp/:path*",
  ],
};