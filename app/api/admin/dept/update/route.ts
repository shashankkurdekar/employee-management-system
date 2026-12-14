import { requireAdmin } from "@/lib/auth";
import pool from "@/lib/db";
import { RowDataPacket } from "mysql2";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest) {
  try {
    const auth = await requireAdmin();

    if (!auth.success) {
      return auth.response;
    }

    const { deptNo, dname, loc } = await req.json();

    if (!deptNo || !dname || !loc) {
      return NextResponse.json("Invalid request data", { status: 400 });
    }

    const [existingDept] = await pool.query<RowDataPacket[]>("SELECT 1 FROM dept WHERE DEPTNO = ? LIMIT 1", [deptNo]);

    if (existingDept.length > 0) {
      await pool.query("UPDATE dept SET DNAME = ?, LOC = ? WHERE DEPTNO = ?", [dname.toUpperCase(), loc.toUpperCase(), deptNo]);
      return NextResponse.json("Department updated successfully", { status: 200 });
    } else {
      return NextResponse.json("Department not found", { status: 404 });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json("Internal Server Error", { status: 500 });
  }
}
