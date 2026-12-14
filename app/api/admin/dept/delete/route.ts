import { requireAdmin } from "@/lib/auth";
import pool from "@/lib/db";
import type { PoolConnection } from "mysql2/promise";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(req: NextRequest) {
  try {
    const auth = await requireAdmin();

    if (!auth.success) {
      return auth.response;
    }

    const { deptNo } = await req.json();

    if (!deptNo) {
      return NextResponse.json("Invalid department number", { status: 400 });
    }

    let connection: PoolConnection | undefined;

    try {
      connection = await pool.getConnection();

      await connection.beginTransaction();

      await connection.execute(
        "UPDATE emp SET DEPTNO = NULL WHERE DEPTNO = ?",
        [deptNo],
      );
      await connection.execute("DELETE FROM dept WHERE DEPTNO = ?", [deptNo]);

      await connection.commit();

      await connection.execute("UPDATE stats SET DeptCount = DeptCount - 1");

      return NextResponse.json("Department deleted successfully", { status: 200 });
    } catch (error) {
      if (connection) {
        await connection.rollback();
      }
      console.error(error);
      return NextResponse.json("Failed to delete department", { status: 500 });
    } finally {
      if (connection) {
        connection.release();
      }
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json("Internal Server Error", { status: 500 });
  }
}
