
import type { RowDataPacket } from "mysql2";

export type EmployeeStatus = "ACTIVE" | "INACTIVE";
export type EmployeeRole = "ADMIN" | "EMPLOYEE";

export interface IEmployee extends RowDataPacket {
   EMPNO: number;
  ENAME: string;
  PASSWORD: string;
  JOB: string | null;
  MGR: number | null;
  HIREDATE: Date | null;
  SAL: string | null;
  COMM: string | null;
  DEPTNO: number | null;
  STATUS: string | null;
  ROLE: string | null;
}

export interface ICreateEmployee {
  ENAME: string;
  PASSWORD: string;
  JOB?: string | null;
  MGR?: number | null;
  HIREDATE?: Date | string | null;
  SAL?: string | number | null;
  COMM?: string | number | null;
  DEPTNO?: number | null;
  STATUS?: EmployeeStatus | null;
  ROLE?: EmployeeRole | null;
}

export interface IUpdateEmployee {
  ENAME?: string;
  PASSWORD?: string;
  JOB?: string | null;
  MGR?: number | null;
  HIREDATE?: Date | string | null;
  SAL?: string | number | null;
  COMM?: string | number | null;
  DEPTNO?: number | null;
  STATUS?: EmployeeStatus | null;
  ROLE?: EmployeeRole | null;
}
