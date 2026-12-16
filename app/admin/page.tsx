import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import pool from "@/lib/db";
import type { RowDataPacket } from "mysql2";

import {
  DepartmentTableBody,
  EmployeeProjectsTableBody,
  EmployeeTableBody,
  ProjectsTableBody,
} from "./components/TableBody";

import { IDepartment, IProject } from "@/types";
import { IEmployees } from "@/types/emp.interface";
import { IEmployeeProjects } from "@/types/empProject.interface";

import {
  Building2,
  Users,
  BriefcaseBusiness,
  FolderKanban,
  ArrowUpRight,
  LayoutDashboard,
  Activity,
  ClipboardList,
} from "lucide-react";

type StatsRow = RowDataPacket & {
  DeptCount: number;
  EmpCount: number;
  EmpProjectsCount: number;
  ProjectsCount: number;
};

const Dashboard = async () => {
  const [statsRes, deptRes, empRes, empProjectsRes, projectsRes] =
    await Promise.allSettled([
      pool.query<StatsRow[]>("select * from stats"),
      pool.query<IDepartment[]>(
        "select * from dept order by deptno desc limit 5",
      ),
      pool.query<IEmployees[]>(
        "select e.empno as EMPNO, e.ename as ENAME, e.email as EMAIL, e.job as JOB, e.deptno as DEPTNO, e.mgr as MGR, e.hiredate as HIREDATE, e.sal as SAL, e.comm as COMM, e.status as STATUS, e.role as ROLE, m.ENAME as ManagerName, d.DNAME as DeptName from emp e left join emp m on e.MGR = m.EMPNO left join dept d on e.DEPTNO = d.DEPTNO order by e.EMPNO desc limit 5",
      ),
      pool.query<IEmployeeProjects[]>(
        "select e.ename as EmployeeName, p.pname as ProjectName, ep.* from emp_projects ep inner join emp e on ep.empno = e.EMPNO inner join projects p on ep.projid = p.projid order by ep.projid desc limit 5",
      ),
      pool.query<IProject[]>(
        "select * from projects order by projid desc limit 5",
      ),
    ]);
  const count =
    statsRes.status === "fulfilled" ? statsRes.value[0][0] : undefined;
  const deptRows = deptRes.status === "fulfilled" ? deptRes.value[0] : [];
  const empRows = empRes.status === "fulfilled" ? empRes.value[0] : [];
  const empProjectsRows =
    empProjectsRes.status === "fulfilled" ? empProjectsRes.value[0] : [];
  const projectsRows =
    projectsRes.status === "fulfilled" ? projectsRes.value[0] : [];

  const stats = [
    {
      title: "Total Departments",
      value: count?.DeptCount,
      icon: Building2,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "Total Employees",
      value: count?.EmpCount,
      icon: Users,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      title: "Employee Projects",
      value: count?.EmpProjectsCount,
      icon: BriefcaseBusiness,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      title: "Total Projects",
      value: count?.ProjectsCount,
      icon: FolderKanban,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  return (
    <div className="min-h-screen space-y-8 text-slate-100">
      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center ">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <LayoutDashboard className="size-3.5" />
            <span>Admin Panel</span>
            <span>/</span>
            <span className="text-blue-400">Dashboard</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Welcome back! Here&apos;s what&apos;s happening in your
            organization.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#111b2d] px-4 py-2.5 text-xs text-slate-400">
          <Activity className="size-4 text-emerald-400" />
          Organization Overview
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.title}
              className="border-slate-800 bg-[#111b2d] transition-all duration-200 hover:-translate-y-1 hover:border-slate-700"
            >
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <CardDescription className="text-sm font-medium text-slate-400">
                    {stat.title}
                  </CardDescription>

                  <div
                    className={`flex size-11 items-center justify-center rounded-xl ${stat.bg}`}
                  >
                    <Icon className={`size-5 ${stat.color}`} />
                  </div>
                </div>

                <div className="mt-5 flex items-end justify-between">
                  <CardTitle className="text-3xl font-bold tracking-tight text-white">
                    {stat.value}
                  </CardTitle>

                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <ArrowUpRight className="size-3.5 text-emerald-400" />
                    Overview
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* RECENT DEPARTMENTS */}
      <Departments deptRows={deptRows} />

      {/* RECENT EMPLOYEES */}
      <Employees empRows={empRows} />

      {/* EMPLOYEE PROJECTS */}
      <EmployeeProjects empProjectsRows={empProjectsRows} />

      {/* RECENT PROJECTS */}
      <Projects projectsRows={projectsRows} />
    </div>
  );
};

/* ----------------------------------
   REUSABLE SECTION HEADER
---------------------------------- */

function SectionHeader({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
        <Icon className="size-5" />
      </div>

      <div>
        <CardTitle className="text-base font-semibold text-white">
          {title}
        </CardTitle>

        <CardDescription className="mt-1 text-xs text-slate-500">
          {description}
        </CardDescription>
      </div>
    </div>
  );
}

/* ----------------------------------
   TABLE WRAPPER
---------------------------------- */

function TableContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-6 rounded-lg border border-slate-800 max-h-50 overflow-auto">
      {children}
    </div>
  );
}

/* ----------------------------------
   DEPARTMENTS
---------------------------------- */

function Departments({ deptRows }: { deptRows: IDepartment[] }) {
  return (
    <Card className="border-slate-800 bg-[#111b2d]">
      <CardContent className="p-5 sm:p-6">
        <SectionHeader
          title="Recently Added Departments"
          description="Latest departments registered in your organization."
          icon={Building2}
        />

        <TableContainer>
          <Table>
            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-transparent">
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Department Number
                </TableHead>

                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Department Name
                </TableHead>

                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Department Location
                </TableHead>
              </TableRow>
            </TableHeader>

            {deptRows.length > 0 ? (
              <DepartmentTableBody deptRows={deptRows} />
            ) : (
              <TableBody>
                <TableRow className="border-slate-800">
                  <TableCell
                    colSpan={3}
                    className="h-24 text-center text-slate-500"
                  >
                    No Departments Found
                  </TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </TableContainer>
        <p className="text-slate-500 text-center">
          A list of recently added departments.
        </p>
      </CardContent>
    </Card>
  );
}

/* ----------------------------------
   EMPLOYEES
---------------------------------- */

function Employees({ empRows }: { empRows: IEmployees[] }) {
  return (
    <Card className="border-slate-800 bg-[#111b2d]">
      <CardContent className="p-5 sm:p-6">
        <SectionHeader
          title="Recently Joined Employees"
          description="Latest employees registered in your organization."
          icon={Users}
        />

        <TableContainer>
          <Table>
           

            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-transparent">
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Employee Number
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Employee Name
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Employee Email
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Employee Job
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Employee Manager
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Hired Date
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Salary
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Commission
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Department
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>

            {empRows.length > 0 ? (
              <EmployeeTableBody empRows={empRows} />
            ) : (
              <TableBody>
                <TableRow className="border-slate-800">
                  <TableCell
                    colSpan={10}
                    className="max-h-24 text-center text-slate-500"
                  >
                    No Employees Found
                  </TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </TableContainer>
         <p className="text-slate-500 text-center mt-3">
              A list of recently joined employees.
            </p>
      </CardContent>
    </Card>
  );
}

/* ----------------------------------
   EMPLOYEE PROJECTS
---------------------------------- */

function EmployeeProjects({
  empProjectsRows,
}: {
  empProjectsRows: IEmployeeProjects[];
}) {
  return (
    <Card className="border-slate-800 bg-[#111b2d]">
      <CardContent className="p-5 sm:p-6">
        <SectionHeader
          title="Recently Assigned Projects"
          description="Projects currently assigned to your employees."
          icon={ClipboardList}
        />

        <TableContainer>
          <Table>
            

            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-transparent">
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Employee Name
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Project Name
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Hours Allocated
                </TableHead>
              </TableRow>
            </TableHeader>

            {empProjectsRows.length > 0 ? (
              <EmployeeProjectsTableBody empProjectsRows={empProjectsRows} />
            ) : (
              <TableBody>
                <TableRow className="border-slate-800">
                  <TableCell
                    colSpan={3}
                    className="max-h-24 text-center text-slate-500"
                  >
                    No Projects Assigned to Any Employee
                  </TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </TableContainer>
        <p className="text-slate-500 text-center mt-3">
              A list of assigned projects to employees.
            </p>
      </CardContent>
    </Card>
  );
}

/* ----------------------------------
   PROJECTS
---------------------------------- */

function Projects({ projectsRows }: { projectsRows: IProject[] }) {
  return (
    <Card className="border-slate-800 bg-[#111b2d]">
      <CardContent className="p-5 sm:p-6">
        <SectionHeader
          title="Recently Added Projects"
          description="Latest projects created in your organization."
          icon={FolderKanban}
        />

        <TableContainer>
          <Table>
            

            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-transparent">
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Project ID
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Project Name
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Project Budget
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Project Start Date
                </TableHead>
                <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                  Project End Date
                </TableHead>
              </TableRow>
            </TableHeader>

            {projectsRows.length > 0 ? (
              <ProjectsTableBody projectsRows={projectsRows} />
            ) : (
              <TableBody>
                <TableRow className="border-slate-800">
                  <TableCell
                    colSpan={5}
                    className="max-h-24 text-center text-slate-500"
                  >
                    No Projects Found
                  </TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </TableContainer>
        <p className="text-slate-500 text-center mt-3">
              A list of recently added projects.
            </p>
      </CardContent>
    </Card>
  );
}

export default Dashboard;
