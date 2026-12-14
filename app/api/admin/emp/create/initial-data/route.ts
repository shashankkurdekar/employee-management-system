import { requireAdmin } from "@/lib/auth";
import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const auth = await requireAdmin();

    if (!auth.success) {
      return auth.response;
    }

    const [departments] = await pool.query("select * from dept");
    const [managers] = await pool.query("select EMPNO, ENAME from emp");
    return NextResponse.json({ departments, managers }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json("Internal Server Error", { status: 500 });
  }
}
