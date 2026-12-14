import { requireAdmin } from "@/lib/auth";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAdmin();

    if (!auth.success) {
      return auth.response;
    }

    const { deptno, deptname, deptloc } = await req.json();

    if (!deptno || !deptname || !deptloc) {
      return NextResponse.json("All fields are required", {
        status: 403,
      });
    }

    const [existingDept] = await pool.query<RowDataPacket[]>(
      `SELECT 1 FROM dept WHERE deptno = ? OR (dname = ? AND loc = ?) LIMIT 1`,
      [deptno, deptname, deptloc],
    );

    if (existingDept.length > 0) {
      return NextResponse.json(
        { message: "Department Already Exists" },
        { status: 409 },
      );
    }

    await pool.execute("INSERT INTO dept (DEPTNO, DNAME, LOC) VALUES (?, ?, ?)", [deptno, deptname.toUpperCase(), deptloc.toUpperCase()]);

    await pool.execute("UPDATE stats SET DeptCount = DeptCount + 1");

    return NextResponse.json("Department Created Successfully", { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json("Internal Server Error", { status: 500 });
  }
}
