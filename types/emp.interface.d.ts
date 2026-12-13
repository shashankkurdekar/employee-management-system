
import type { RowDataPacket } from "mysql2";

export type EmployeeStatus = "ACTIVE" | "INACTIVE";
export type EmployeeRole = "ADMIN" | "EMPLOYEE";

export interface IEmployee extends RowDataPacket {
   EMPNO: number;
  ENAME: string;
  EMAIL: string;
  PASSWORD: string;
  JOB: string;
  MGR: number | null;
  HIREDATE: string | null;
  SAL: number | null;
  COMM: number | null;
  DEPTNO: number | null;
  STATUS: EmployeeStatus | null;
  ROLE: EmployeeRole | null;
}

export interface ICreateEmployee {
  ENAME: string;
  EMAIL: string;
  PASSWORD: string;
  JOB: string;
  MGR: number | null;
  HIREDATE: Date | string | null;
  SAL: string | number | null;
  COMM: string | number | null;
  DEPTNO: number | null;
  STATUS: EmployeeStatus | null;
  ROLE: EmployeeRole | null;
}

export interface IUpdateEmployee {
  ENAME: string;
  EMAIL: string;
  PASSWORD: string;
  JOB: string;
  MGR: number | null;
  HIREDATE: Date | string | null;
  SAL: string | number | null;
  COMM: string | number | null;
  DEPTNO: number | null;
  STATUS: EmployeeStatus | null;
  ROLE: EmployeeRole | null;
}

interface IEmployees extends IEmployee {
  ManagerName: string;
  DeptName: string;
}