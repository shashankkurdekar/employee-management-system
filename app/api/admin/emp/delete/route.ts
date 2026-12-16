import { requireAdmin } from "@/lib/auth";
import pool from "@/lib/db";
import type { PoolConnection, RowDataPacket } from "mysql2/promise";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(req: NextRequest) {
  try {
    const auth = await requireAdmin();

    if (!auth.success) {
      return auth.response;
    }

    const { empNo } = await req.json();

    if (!empNo) {
      return NextResponse.json("Employee number is required", { status: 400 });
    }
    const [emp] = await pool.query<RowDataPacket[]>("SELECT 1 FROM emp WHERE EMPNO = ? LIMIT 1", [empNo]);

    if (emp.length === 0) {
      return NextResponse.json("Employee not found", { status: 404 });
    }

    let connection: PoolConnection | undefined;

    try {
      connection = await pool.getConnection();

      await connection.beginTransaction();

      const [empProjects] = await pool.query<RowDataPacket[]>("SELECT 1 FROM emp_projects WHERE EMPNO = ? LIMIT 1", [empNo]);

      if (empProjects.length > 0) {
        await connection.execute("DELETE FROM emp_projects WHERE EMPNO = ?", [empNo]);
      }    

      await connection.execute("DELETE FROM emp WHERE EMPNO = ?", [empNo]);

      await connection.commit();

      await connection.execute("UPDATE stats SET EmpCount = EmpCount - 1");

      return NextResponse.json("Employee deleted successfully", { status: 200 });
    } catch (error) {
      if (connection) {
        await connection.rollback();
      }
      console.error(error);
      return NextResponse.json("Failed to delete employee", { status: 500 });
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
