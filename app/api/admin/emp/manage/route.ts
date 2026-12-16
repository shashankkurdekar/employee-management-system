import { requireAdmin } from "@/lib/auth";
import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const auth = await requireAdmin();

    if (!auth.success) {
      return auth.response;
    }

    const [emps] = await pool.query(`select e.empno as EMPNO, e.ename as ENAME, e.email as EMAIL, e.job as JOB, e.deptno as DEPTNO, e.mgr as MGR, e.hiredate as HIREDATE, e.sal as SAL, e.comm as COMM, e.status as STATUS, e.role as ROLE, m.ENAME as ManagerName, d.DNAME as DeptName from emp e left join emp m on e.MGR = m.EMPNO left join dept d on e.DEPTNO = d.DEPTNO`);
    return NextResponse.json(emps, { status: 200 })
  } catch (error) {
    console.error(error);
    return NextResponse.json("Internal Server Error", { status: 500 });
  }
}
