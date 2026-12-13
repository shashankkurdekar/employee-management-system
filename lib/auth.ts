import "server-only";

import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

interface AuthUser extends jwt.JwtPayload {
  email: string;
  role: string;
}

type AuthResult =
  | { success: true; user: AuthUser }
  | { success: false; response: NextResponse };

export async function requireRole(
  ...allowedRoles: string[]
): Promise<AuthResult> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return {
      success: false,
      response: NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      ),
    };
  }

  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    const decoded = jwt.verify(token, secret) as AuthUser;

    if (
      typeof decoded.email !== "string" ||
      typeof decoded.role !== "string"
    ) {
      throw new Error("Invalid token payload");
    }

    if (!allowedRoles.includes(decoded.role.toLowerCase())) {
      return {
        success: false,
        response: NextResponse.json(
          { success: false, message: "Forbidden" },
          { status: 403 }
        ),
      };
    }

    return {
      success: true,
      user: decoded,
    };

  } catch {
    return {
      success: false,
      response: NextResponse.json(
        { success: false, message: "Invalid or expired token" },
        { status: 401 }
      ),
    };
  }
}

export const requireAdmin = () => requireRole("admin");

export const requireEmployee = () => requireRole("employee");
