import { requireAdmin } from "@/lib/auth";
import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest) {
  try {
    const auth = await requireAdmin();

    if (!auth.success) {
      return auth.response;
    }

    const {
      empNo,
      ename,
      email,
      job,
      mgr,
      hiredate,
      sal,
      comm,
      deptno,
      status,
      role,
    } = await req.json();

    await pool.execute(
      "UPDATE emp SET ename = ?, email = ?, job = ?, mgr = ?, hiredate = ?, sal = ?, comm = ?, deptno = ?, status = ?, role = ? WHERE empno = ?",
      [ename, email, job, mgr, hiredate, sal, comm, deptno, status, role, empNo]
    );
    return NextResponse.json("Employee updated successfully", { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json("Internal Server Error", { status: 500 });
  }
}
