import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import jwt, { JwtPayload } from 'jsonwebtoken';

/** Uses the same JWT_SECRET as your login route. Change ADMIN_TOKEN_COOKIE if your login uses another cookie name. */
export async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token || !process.env.JWT_SECRET) {
    return { error: NextResponse.json({ message: 'Unauthorized' }, { status: 401 }) };
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as JwtPayload & { role?: string;};
    const role = String(decoded.role ?? '').toUpperCase();
    if (role !== 'ADMIN') {
      return { error: NextResponse.json({ message: 'Forbidden: admin access required' }, { status: 403 }) };
    }
    return { user: decoded };
  } catch {
    return { error: NextResponse.json({ message: 'Invalid or expired session' }, { status: 401 }) };
  }
}

export function jsonError(error: unknown) {
  console.error(error);
  return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
}
