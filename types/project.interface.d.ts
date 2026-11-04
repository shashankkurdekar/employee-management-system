
import type { RowDataPacket } from "mysql2";

export interface IProject extends RowDataPacket {
  PROJID: number;
  PNAME: string;
  BUDGET: string | null;
  START_DATE: Date | null;
  END_DATE: Date | null;
}

export interface ICreateProject {
  PNAME: string;
  BUDGET?: string | number | null;
  START_DATE?: Date | string | null;
  END_DATE?: Date | string | null;
}

export interface IUpdateProject {
  PNAME?: string;
  BUDGET?: string | number | null;
  START_DATE?: Date | string | null;
  END_DATE?: Date | string | null;
}
