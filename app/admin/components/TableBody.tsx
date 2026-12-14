"use client";

import { useRouter } from "next/navigation";
import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { IDepartment, IProject } from "@/types";
import formatHireDate from "@/lib/formatDate";
import { IEmployees } from "@/types/emp.interface";
import formatDate from "@/lib/formatDate";
import { IEmployeeProjects } from "@/types/empProject.interface";

export function DepartmentTableBody({ deptRows }: { deptRows: IDepartment[] }) {
  const router = useRouter();

  return (
    <TableBody className="max-h-50 cursor-pointer overflow-y-auto">
      {deptRows.map((dept) => (
        <Tooltip key={dept.DNAME}>
          <TooltipTrigger
            render={
              <TableRow
                onClick={() =>
                  router.push(`/admin/dept/manage?id=${dept.DEPTNO}`)
                }
              >
                <TableCell className="font-medium">{dept.DEPTNO}</TableCell>
                <TableCell>{dept.DNAME}</TableCell>
                <TableCell>{dept.LOC}</TableCell>
              </TableRow>
            }
          />
          <TooltipContent side="bottom">
            <p className="text-sm">Click to Manage Department</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </TableBody>
  );
}
export function EmployeeTableBody({ empRows }: { empRows: IEmployees[] }) {
  const router = useRouter();

  return (
    <TableBody className="max-h-50 cursor-pointer overflow-y-auto">
      {empRows.map((emp) => (
        <Tooltip key={emp.EMAIL}>
          <TooltipTrigger
            render={
              <TableRow
                onClick={() => router.push(`/admin/emp/manage?id=${emp.EMPNO}`)}
              >
                <TableCell className="font-medium">{emp.EMPNO}</TableCell>
                <TableCell>{emp.ENAME}</TableCell>
                <TableCell>{emp.EMAIL}</TableCell>
                <TableCell>{emp.JOB}</TableCell>
                <TableCell>
                  {emp.ManagerName || "No Manager Assigned"}
                </TableCell>
                <TableCell>{formatHireDate(emp.HIREDATE)}</TableCell>
                <TableCell>{emp.SAL || "No Salary"}</TableCell>
                <TableCell>{emp.COMM || "No Commission"}</TableCell>
                <TableCell>{emp.DeptName || "No Department"}</TableCell>
                <TableCell>{emp.STATUS}</TableCell>
              </TableRow>
            }
          />
          <TooltipContent side="bottom">
            <p className="text-sm">Click to Manage Employee</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </TableBody>
  );
}
export function EmployeeProjectsTableBody({
  empProjectsRows,
}: {
  empProjectsRows: IEmployeeProjects[];
}) {
  const router = useRouter();

  return (
    <TableBody className="max-h-50 cursor-pointer overflow-y-auto">
      {empProjectsRows.map((empProj, index) => (
        <Tooltip key={`${empProj.PROJID}-${empProj.EMPNO}-${index + 1}`}>
          <TooltipTrigger
            render={
              <TableRow
                onClick={() =>
                  router.push(
                    `/admin/emp_projects/manage?empid=${empProj.EMPNO}&projid=${empProj.PROJID}`,
                  )
                }
              >
                <TableCell className="font-medium">{empProj.EmployeeName}</TableCell>
                <TableCell>{empProj.ProjectName}</TableCell>
                <TableCell>{empProj.HOURS_ALLOC}</TableCell>
              </TableRow>
            }
          />
          <TooltipContent side="bottom">
            <p className="text-sm">Click to Manage Employee Project</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </TableBody>
  );
}
export function ProjectsTableBody({
  projectsRows,
}: {
  projectsRows: IProject[];
}) {
  const router = useRouter();

  return (
    <TableBody className="max-h-50 cursor-pointer overflow-y-auto">
      {projectsRows.map((project) => (
        <Tooltip key={project.PROJID}>
          <TooltipTrigger
            render={
              <TableRow
                onClick={() =>
                  router.push(
                    `/admin/projects/manage?empid=${project.PROJID}`,
                  )
                }
              >
                <TableCell className="font-medium">{project.PROJID}</TableCell>
                <TableCell className="font-medium">{project.PNAME}</TableCell>
                <TableCell>₹{project.BUDGET}</TableCell>
                <TableCell>{formatDate(project.START_DATE!)}</TableCell>
                <TableCell>{formatDate(project.END_DATE!)}</TableCell>
              </TableRow>
            }
          />
          <TooltipContent side="bottom">
            <p className="text-sm">Click to Manage Project</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </TableBody>
  );
}
