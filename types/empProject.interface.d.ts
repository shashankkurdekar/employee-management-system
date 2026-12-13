import type { RowDataPacket } from "mysql2";

export interface IEmployeeProject extends RowDataPacket {
  EMPNO: number;
  PROJID: number;
  HOURS_ALLOC: number | null;
}

export interface ICreateEmployeeProject {
  EMPNO: number;
  PROJID: number;
  HOURS_ALLOC?: number | null;
}

export interface IUpdateEmployeeProject {
  HOURS_ALLOC?: number | null;
}

export interface IEmployeeProjects extends IEmployeeProject {
  EmployeeName: string;
  ProjectName: string;
}