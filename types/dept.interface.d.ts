import { RowDataPacket } from "mysql2";

export interface IDepartment extends RowDataPacket {
  DEPTNO: number;
  DNAME: string | null;
  LOC: string | null;
}

// For inserting a department
export interface ICreateDepartment {
  DNAME?: string | null;
  LOC?: string | null;
}

// For updating a department
export interface IUpdateDepartment {
  DNAME?: string | null;
  LOC?: string | null;
}
