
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

// Employee listing with joined department and manager names
export interface IEmployees extends IEmployee {
  ManagerName: string | null;
  DeptName: string | null;
}

// For inserting an employee
export interface ICreateEmployee {
  ENAME: string;
  EMAIL: string;
  PASSWORD: string;
  JOB: string;
  MGR: number | null;
  HIREDATE: Date | string | null;
  SAL: number | null;
  COMM: number | null;
  DEPTNO: number | null;
  STATUS: EmployeeStatus | null;
  ROLE: EmployeeRole | null;
}

// For updating an employee (password is optional)
export interface IUpdateEmployee {
  ENAME: string;
  EMAIL: string;
  PASSWORD?: string;
  JOB: string;
  MGR: number | null;
  HIREDATE: Date | string | null;
  SAL: number | null;
  COMM: number | null;
  DEPTNO: number | null;
  STATUS: EmployeeStatus | null;
  ROLE: EmployeeRole | null;
}
