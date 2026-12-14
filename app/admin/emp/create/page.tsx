"use client";

import { useLayoutEffect, useState } from "react";
import {
  UserPlus,
  User,
  Mail,
  LockKeyhole,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Wallet,
  Users,
  RotateCcw,
  Save,
  ShieldCheck,
} from "lucide-react";
import { toast } from "react-hot-toast";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { IDepartment } from "@/types/dept.interface";

import type {
  IEmployee,
  ICreateEmployee,
  EmployeeStatus,
  EmployeeRole,
} from "@/types/emp.interface";

interface EmployeeFormData {
  ENAME: string;
  EMAIL: string;
  PASSWORD: string;
  JOB: string;
  MGR: string;
  HIREDATE: string;
  SAL: string;
  COMM: string;
  DEPTNO: string;
  STATUS: EmployeeStatus;
  ROLE: EmployeeRole;
}

const initialFormData: EmployeeFormData = {
  ENAME: "",
  EMAIL: "",
  PASSWORD: "",
  JOB: "",
  MGR: "",
  HIREDATE: new Date().toISOString().slice(0, 10),
  SAL: "",
  COMM: "",
  DEPTNO: "",
  STATUS: "ACTIVE",
  ROLE: "EMPLOYEE",
};

export default function CreateEmployee({}) {
  const [formData, setFormData] = useState<EmployeeFormData>(initialFormData);

  const [departments, setDepartments] = useState<IDepartment[]>([]);
  const [managers, setManagers] = useState<
    Pick<IEmployee, "EMPNO" | "ENAME">[]
  >([]);

  useLayoutEffect(() => {
    async function fetchInitialData() {
      try {
        const res = await fetch("/api/admin/emp/create/initial-data");
        if (res.ok) {
          const data = await res.json();
          setDepartments(data.departments);
          setManagers(data.managers);
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch initial data.", {
          duration: 3000,
          position: "top-center",
        });
      }
    }

    fetchInitialData();
  }, []);

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFormData(initialFormData);
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const employeeData: ICreateEmployee = {
      ENAME: formData.ENAME.trim(),
      EMAIL: formData.EMAIL.trim(),
      PASSWORD: formData.PASSWORD,
      JOB: formData.JOB.trim(),

      MGR: formData.MGR ? Number(formData.MGR) : null,

      HIREDATE: formData.HIREDATE
        ? `${formData.HIREDATE} ${new Date().toTimeString().slice(0, 8)}`
        : null,

      SAL: formData.SAL ? Number(formData.SAL) : null,

      COMM: formData.COMM ? Number(formData.COMM) : null,

      DEPTNO: formData.DEPTNO ? Number(formData.DEPTNO) : null,

      STATUS: formData.STATUS,
      ROLE: formData.ROLE,
    };

    try {
      const res = await fetch("/api/admin/emp/create", {
        method: "POST",
        body: JSON.stringify(employeeData),
      });
      if (res.ok) {
        toast.success("Employee created successfully.", {
          duration: 3000,
          position: "top-center",
        });
        setFormData(initialFormData);
      }
      else if (res.status === 409) {
        toast.error("Employee with this email already exists.", {
          duration: 3000,
          position: "top-center",
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to create employee.", {
        duration: 3000,
        position: "top-center",
      });
    }
  };

  const inputClass =
    "h-11 border-slate-700 bg-[#0b1424] text-white placeholder:text-slate-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/20";

  const selectClass =
    "h-11 w-full rounded-md border border-slate-700 bg-[#0b1424] px-3 text-sm text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

  const labelClass = "mb-2 block text-sm font-medium text-slate-300";

  return (
    <main className="min-h-screen bg-[#080d17] p-5 text-white md:p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
          <span>Admin</span>
          <span>/</span>
          <span className="text-blue-400">Create Employee</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Create Employee
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Add a new employee to your organization.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/10 px-4 py-2.5 text-sm text-blue-400">
            <UserPlus className="h-4 w-4" />
            New Employee
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mx-auto max-w-5xl">
        {/* Personal Information */}
        <Card className="mb-6 border-slate-800 bg-[#111827] text-white shadow-none">
          <CardHeader className="border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/10 p-2.5">
                <User className="h-5 w-5 text-blue-400" />
              </div>

              <div>
                <CardTitle className="text-base">
                  Personal Information
                </CardTitle>
                <CardDescription className="mt-1 text-slate-400">
                  Basic employee details and login credentials.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="grid gap-5 p-5 sm:grid-cols-2">
            {/* Employee Name */}
            <div>
              <label className={labelClass}>
                Employee Name <span className="text-red-400">*</span>
              </label>

              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  name="ENAME"
                  value={formData.ENAME}
                  onChange={handleChange}
                  placeholder="Enter employee name"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className={labelClass}>
                Email Address <span className="text-red-400">*</span>
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  name="EMAIL"
                  type="email"
                  value={formData.EMAIL}
                  onChange={handleChange}
                  placeholder="employee@example.com"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Password */}
            <div className="sm:col-span-2">
              <label className={labelClass}>
                Password <span className="text-red-400">*</span>
              </label>

              <div className="relative">
                <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  name="PASSWORD"
                  type={showPassword ? "text" : "password"}
                  value={formData.PASSWORD}
                  onChange={handleChange}
                  placeholder="Enter employee password"
                  required
                  className={`${inputClass} pl-10 pr-16`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-blue-400 hover:text-blue-300"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Employment Information */}
        <Card className="mb-6 border-slate-800 bg-[#111827] text-white shadow-none">
          <CardHeader className="border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-500/10 p-2.5">
                <BriefcaseBusiness className="h-5 w-5 text-purple-400" />
              </div>

              <div>
                <CardTitle className="text-base">
                  Employment Information
                </CardTitle>
                <CardDescription className="mt-1 text-slate-400">
                  Employee role, reporting manager and department.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="grid gap-5 p-5 sm:grid-cols-2">
            {/* Job */}
            <div>
              <label className={labelClass}>
                Job Title <span className="text-red-400">*</span>
              </label>

              <div className="relative">
                <BriefcaseBusiness className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  name="JOB"
                  value={formData.JOB}
                  onChange={handleChange}
                  placeholder="e.g. Software Developer"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Hire Date */}
            <div>
              <label className={labelClass}>Hire Date</label>

              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  name="HIREDATE"
                  type="date"
                  value={formData.HIREDATE}
                  onChange={handleChange}
                  className={`${inputClass} pl-10 scheme-dark`}
                />
              </div>
            </div>

            {/* Department */}
            <div>
              <label className={labelClass}>Department</label>

              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <select
                  name="DEPTNO"
                  value={formData.DEPTNO}
                  onChange={handleChange}
                  className={`${selectClass} pl-10`}
                >
                  <option value="">Select department</option>

                  {departments.map((dept) => (
                    <option key={dept.DEPTNO} value={dept.DEPTNO}>
                      ({dept.DEPTNO}) {dept.DNAME} - {dept.LOC}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Manager */}
            <div>
              <label className={labelClass}>Reporting Manager</label>

              <div className="relative">
                <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <select
                  name="MGR"
                  value={formData.MGR}
                  onChange={handleChange}
                  className={`${selectClass} pl-10`}
                >
                  <option value="">No manager</option>

                  {managers.map((manager) => (
                    <option key={manager.EMPNO} value={manager.EMPNO}>
                      {manager.ENAME} ({manager.EMPNO})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Salary Information */}
        <Card className="mb-6 border-slate-800 bg-[#111827] text-white shadow-none">
          <CardHeader className="border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-emerald-500/10 p-2.5">
                <Wallet className="h-5 w-5 text-emerald-400" />
              </div>

              <div>
                <CardTitle className="text-base">Salary Information</CardTitle>
                <CardDescription className="mt-1 text-slate-400">
                  Compensation and commission details.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="grid gap-5 p-5 sm:grid-cols-2">
            {/* Salary */}
            <div>
              <label className={labelClass}>Salary</label>

              <div className="relative">
                <Wallet className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  name="SAL"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.SAL}
                  onChange={handleChange}
                  placeholder="Enter salary"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Commission */}
            <div>
              <label className={labelClass}>Commission</label>

              <Input
                name="COMM"
                type="number"
                min="0"
                step="0.01"
                value={formData.COMM}
                onChange={handleChange}
                placeholder="Enter commission"
                className={inputClass}
              />
            </div>
          </CardContent>
        </Card>

        {/* Account Settings */}
        <Card className="mb-6 border-slate-800 bg-[#111827] text-white shadow-none">
          <CardHeader className="border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-amber-500/10 p-2.5">
                <ShieldCheck className="h-5 w-5 text-amber-400" />
              </div>

              <div>
                <CardTitle className="text-base">Account Settings</CardTitle>
                <CardDescription className="mt-1 text-slate-400">
                  Configure employee account status and permissions.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="grid gap-5 p-5 sm:grid-cols-2">
            {/* Status */}
            <div>
              <label className={labelClass}>Account Status</label>

              <select
                name="STATUS"
                value={formData.STATUS}
                onChange={handleChange}
                className={selectClass}
              >
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>

            {/* Role */}
            <div>
              <label className={labelClass}>Account Role</label>

              <select
                name="ROLE"
                value={formData.ROLE}
                onChange={handleChange}
                className={selectClass}
              >
                <option value="EMPLOYEE">Employee</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="h-11 border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset Form
          </Button>

          <Button
            type="submit"
            className="h-11 bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700"
          >
            <Save className="mr-2 h-4 w-4" />
            Create Employee
          </Button>
        </div>
      </form>
    </main>
  );
}
