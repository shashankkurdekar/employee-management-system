import { requireAdmin } from "@/lib/auth";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from 'bcrypt';
export async function POST(req: NextRequest) {
  try {
    const auth = await requireAdmin();

    if (!auth.success) {
      return auth.response;
    }

    const { ENAME, EMAIL, PASSWORD, JOB, MGR, HIREDATE, SAL, COMM, DEPTNO, STATUS, ROLE } = await req.json();

    if (!ENAME || !EMAIL || !PASSWORD || !JOB) {
      return NextResponse.json("Missing required fields", { status: 400 });
    }

    const [existingEmployee] = await pool.query<RowDataPacket[]>(
      "SELECT 1 FROM emp WHERE EMAIL = ? LIMIT 1",
      [EMAIL]
    );

    if (existingEmployee.length > 0) {
      return NextResponse.json("Employee with this email already exists", { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(PASSWORD, 10);

    await pool.execute(
      "INSERT INTO emp (ENAME, EMAIL, PASSWORD, JOB, MGR, HIREDATE, SAL, COMM, DEPTNO, STATUS, ROLE) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [ENAME, EMAIL, hashedPassword, JOB, MGR || null, HIREDATE || null, SAL || null, COMM || null, DEPTNO || null, STATUS, ROLE]
    );

    await pool.query("UPDATE stats SET EmpCount = EmpCount + 1");

    return NextResponse.json("Employee created successfully", { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json("Internal Server Error", { status: 500 });
  }
}
