import bcrypt from 'bcrypt';
import { NextResponse } from 'next/server';
import pool from '@/lib/db'
export async function GET() {
    try {
        const password = await bcrypt.hash("admin@123", 10);
        const [createdAdmin] = await pool.execute(
          "INSERT INTO `emp` (`EMPNO`, `ENAME`, `EMAIL`, `PASSWORD`, `JOB`, `MGR`, `HIREDATE`, `SAL`, `COMM`, `DEPTNO`, `STATUS`, `ROLE`) VALUES (NULL, 'ADMIN', 'admin@emp.com', ?, NULL, NULL, CURRENT_TIMESTAMP, NULL, NULL, NULL, 'ACTIVE', 'ADMIN')", [password]
        );

        if (createdAdmin) {
            return NextResponse.json(createdAdmin, { status: 201 });
        }

    } catch (error) {
        console.error(error);
        return NextResponse.json("Internal server error", { status: 500 })
    }
}