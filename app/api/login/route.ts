import { cookies } from 'next/headers';
import bcrypt from 'bcrypt';
import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db'
import jwt from 'jsonwebtoken'
export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json("Email and Password are required", { status: 403 })
        }

        const [rows] = await pool.query('SELECT password, role, email FROM emp WHERE email = ?', [email]);
        const employee = (rows as { password: string, role: string; email: string; }[])[0];

        if (!employee) {
            return NextResponse.json("Invalid email or password", { status: 401 });
        }

        const passwordMatches = await bcrypt.compare(password, employee.password);
        if (!passwordMatches) {
            return NextResponse.json("Invalid email or password", { status: 401 });
        }

        const token = jwt.sign({ role: employee.role, email: employee.email }, process.env.JWT_SECRET || "");

        const cookieStore = await cookies();

        cookieStore.set("token", token, {
          httpOnly: true,
          secure: true,
          sameSite: "strict",
          maxAge: 60 * 60 * 24 * 7, // 1 week
        });

        return NextResponse.json({ message: "Login successful", role: employee.role }, { status: 200 });

    } catch (error) {
        console.error(error);
        return NextResponse.json("Internal server error", { status: 500 })
    }
}