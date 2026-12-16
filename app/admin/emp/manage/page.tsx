
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Users,
  Search,
  Pencil,
  Trash2,
  Mail,
  Hash,
  X,
  BriefcaseBusiness,
  Building2,
  UserRound,
  Wallet,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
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

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import type {
  IEmployees,
  EmployeeStatus,
  EmployeeRole,
} from "@/types/emp.interface";

import type { IDepartment } from "@/types/dept.interface";

import { toast } from "react-hot-toast";
import { useSearchParams } from "next/navigation";

interface EmployeeFormData {
  ENAME: string;
  EMAIL: string;
  JOB: string;
  MGR: string;
  HIREDATE: string;
  SAL: string;
  COMM: string;
  DEPTNO: string;
  STATUS: EmployeeStatus;
  ROLE: EmployeeRole;
}

export default function ManageEmployees() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [employeeList, setEmployeeList] = useState<IEmployees[]>([]);
  const [departmentList, setDepartmentList] = useState<IDepartment[]>([]);

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [selectedEmployee, setSelectedEmployee] =
    useState<IEmployees | null>(null);

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [formData, setFormData] = useState<EmployeeFormData>({
    ENAME: "",
    EMAIL: "",
    JOB: "",
    MGR: "",
    HIREDATE: "",
    SAL: "",
    COMM: "",
    DEPTNO: "",
    STATUS: "ACTIVE",
    ROLE: "EMPLOYEE",
  });

  // Fetch employees and departments
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        const [employeeRes, departmentRes] = await Promise.all([
          fetch("/api/admin/emp/manage"),
          fetch("/api/admin/dept/manage"),
        ]);

        if (!employeeRes.ok) {
          throw new Error("Failed to fetch employees");
        }

        if (!departmentRes.ok) {
          throw new Error("Failed to fetch departments");
        }

        const [employees, departments] = await Promise.all([
          employeeRes.json(),
          departmentRes.json(),
        ]);

        setEmployeeList(employees);
        setDepartmentList(departments);
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch employee details", {
          duration: 3000,
          position: "top-center",
        });
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Search and filter employees
  const filteredEmployees = useMemo(() => {
    return employeeList.filter((emp) => {
      const matchesSearch = id
        ? emp.EMPNO.toString().includes(id)
        : `${emp.EMPNO} ${emp.ENAME} ${emp.EMAIL} ${emp.JOB} ${emp.DeptName ?? ""} ${emp.ManagerName ?? ""}`
            .toLowerCase()
            .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || emp.STATUS === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [employeeList, search, id, statusFilter]);

  const activeCount = employeeList.filter(
    (emp) => emp.STATUS === "ACTIVE"
  ).length;

  const inactiveCount = employeeList.filter(
    (emp) => emp.STATUS === "INACTIVE"
  ).length;

  // Open edit dialog
  const handleEdit = (employee: IEmployees) => {
    setSelectedEmployee(employee);

    setFormData({
      ENAME: employee.ENAME,
      EMAIL: employee.EMAIL,
      JOB: employee.JOB,
      MGR: employee.MGR?.toString() ?? "",
      HIREDATE: employee.HIREDATE?.slice(0, 10) ?? "",
      SAL: employee.SAL?.toString() ?? "",
      COMM: employee.COMM?.toString() ?? "",
      DEPTNO: employee.DEPTNO?.toString() ?? "",
      STATUS: employee.STATUS ?? "ACTIVE",
      ROLE: employee.ROLE ?? "EMPLOYEE",
    });

    setEditOpen(true);
  };

  // Update employee
  const handleUpdate = async () => {
    if (!selectedEmployee) return;

    if (
      !formData.ENAME.trim() ||
      !formData.EMAIL.trim() ||
      !formData.JOB.trim()
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    const employeeData = {
      empNo: selectedEmployee.EMPNO,
      ename: formData.ENAME.trim(),
      email: formData.EMAIL.trim(),
      job: formData.JOB.trim(),
      mgr: formData.MGR ? Number(formData.MGR) : null,
      hiredate: formData.HIREDATE || null,
      sal: formData.SAL ? Number(formData.SAL) : null,
      comm: formData.COMM ? Number(formData.COMM) : null,
      deptno: formData.DEPTNO ? Number(formData.DEPTNO) : null,
      status: formData.STATUS,
      role: formData.ROLE,
    };

    try {
      setUpdating(true);

      const res = await fetch("/api/admin/emp/update", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(employeeData),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "Employee updated successfully", {
          duration: 3000,
          position: "top-center",
        });

        setEmployeeList((prev) =>
          prev.map((emp) =>
            emp.EMPNO === selectedEmployee.EMPNO
              ? {
                  ...emp,
                  ENAME: formData.ENAME.trim(),
                  EMAIL: formData.EMAIL.trim(),
                  JOB: formData.JOB.trim(),
                  MGR: employeeData.mgr,
                  HIREDATE: employeeData.hiredate,
                  SAL: employeeData.sal,
                  COMM: employeeData.comm,
                  DEPTNO: employeeData.deptno,
                  STATUS: formData.STATUS,
                  ROLE: formData.ROLE,
                  ManagerName:
                    prev.find(
                      (manager) =>
                        manager.EMPNO === employeeData.mgr
                    )?.ENAME ?? null,
                  DeptName:
                    departmentList.find(
                      (dept) => dept.DEPTNO === employeeData.deptno
                    )?.DNAME ?? null,
                }
              : emp
          )
        );

        setEditOpen(false);
        setSelectedEmployee(null);
      } else if (res.status === 404) {
        toast.error(data.message || "Employee not found");
      } else {
        toast.error(data.message || "Failed to update employee");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update employee", {
        duration: 3000,
        position: "top-center",
      });
    } finally {
      setUpdating(false);
    }
  };

  // Open delete confirmation
  const handleDeleteClick = (employee: IEmployees) => {
    setSelectedEmployee(employee);
    setDeleteOpen(true);
  };

  // Delete employee
  const handleDelete = async () => {
    if (!selectedEmployee) return;

    try {
      setDeleting(true);

      const res = await fetch("/api/admin/emp/delete", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          empNo: selectedEmployee.EMPNO,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "Employee deleted successfully", {
          duration: 3000,
          position: "top-center",
        });

        setEmployeeList((prev) =>
          prev.filter(
            (emp) => emp.EMPNO !== selectedEmployee.EMPNO
          )
        );

        setDeleteOpen(false);
        setSelectedEmployee(null);
      } else if (res.status === 404) {
        toast.error(data.message || "Employee not found");
      } else {
        toast.error(data.message || "Failed to delete employee");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete employee", {
        duration: 3000,
        position: "top-center",
      });
    } finally {
      setDeleting(false);
    }
  };

  const inputClass =
    "border-slate-700 bg-[#0b1424] text-white placeholder:text-slate-500 focus-visible:ring-blue-500";

  const selectClass =
    "h-10 w-full rounded-md border border-slate-700 bg-[#0b1424] px-3 text-sm text-white outline-none focus:border-blue-500";

  return (
    <div className="min-h-screen bg-[#080d17] p-5 text-slate-100 md:p-8">

      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Admin</span>
            <span>/</span>
            <span className="text-blue-400">Manage Employees</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-white">
            Manage Employees
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            View, edit and manage your organization employees.
          </p>
        </div>

        <Badge className="w-fit border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-blue-400">
          <Users className="mr-2 h-4 w-4" />
          {employeeList.length} Employees
        </Badge>
      </div>

      {/* Employee Statistics */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">

        <Card className="border-slate-800 bg-[#111b2d] text-white shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-blue-500/10 p-3">
              <Users className="h-6 w-6 text-blue-400" />
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Total Employees
              </p>
              <h2 className="text-2xl font-bold">
                {employeeList.length}
              </h2>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-[#111b2d] text-white shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-emerald-500/10 p-3">
              <UserRound className="h-6 w-6 text-emerald-400" />
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Active Employees
              </p>
              <h2 className="text-2xl font-bold">
                {activeCount}
              </h2>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-[#111b2d] text-white shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-red-500/10 p-3">
              <Users className="h-6 w-6 text-red-400" />
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Inactive Employees
              </p>
              <h2 className="text-2xl font-bold">
                {inactiveCount}
              </h2>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Employee Table */}
      <Card className="overflow-hidden border-slate-800 bg-[#111827] text-white shadow-none">

        <CardHeader className="gap-4 border-b border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-lg">
              All Employees
            </CardTitle>

            <CardDescription className="mt-1 text-slate-400">
              Manage existing employee records.
            </CardDescription>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-2/3 text-slate-500" />

              <Input
                placeholder="Search employees..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`${inputClass} pl-9`}
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-2/3 text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={selectClass}
            >
              <option value="ALL">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="max-h-137.5 overflow-auto">

            <Table>
              <TableHeader>
                <TableRow className="border-slate-800 bg-[#0d1627] hover:bg-[#0d1627]">

                  <TableHead className="sticky top-0 z-20 whitespace-nowrap bg-[#0d1627] text-slate-400">
                    Employee No.
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 whitespace-nowrap bg-[#0d1627] text-slate-400">
                    Employee
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 whitespace-nowrap bg-[#0d1627] text-slate-400">
                    Job
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 whitespace-nowrap bg-[#0d1627] text-slate-400">
                    Department
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 whitespace-nowrap bg-[#0d1627] text-slate-400">
                    Manager
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 whitespace-nowrap bg-[#0d1627] text-slate-400">
                    Salary
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 whitespace-nowrap bg-[#0d1627] text-slate-400">
                    Status
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 whitespace-nowrap bg-[#0d1627] text-slate-400">
                    Role
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 whitespace-nowrap bg-[#0d1627] text-right text-slate-400">
                    Actions
                  </TableHead>

                </TableRow>
              </TableHeader>

              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={9} className="h-40 text-center text-slate-400">
                      Loading employees...
                    </TableCell>
                  </TableRow>
                ) : filteredEmployees.length > 0 ? (
                  filteredEmployees.map((emp) => (
                    <TableRow
                      key={emp.EMPNO}
                      className="border-slate-800 transition-colors hover:bg-slate-800/40"
                    >

                      <TableCell>
                        <div className="flex items-center gap-2 text-slate-300">
                          <Hash className="h-4 w-4 text-slate-500" />
                          {emp.EMPNO}
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex min-w-52 items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 font-semibold text-blue-400">
                            {emp.ENAME.charAt(0).toUpperCase()}
                          </div>

                          <div className="min-w-0">
                            <p className="font-medium text-slate-100">
                              {emp.ENAME}
                            </p>

                            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                              <Mail className="h-3 w-3 shrink-0" />
                              {emp.EMAIL}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-slate-300">
                        <div className="flex items-center gap-2">
                          <BriefcaseBusiness className="h-4 w-4 text-slate-500" />
                          {emp.JOB}
                        </div>
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-slate-300">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-slate-500" />
                          {emp.DeptName ?? "Not assigned"}
                        </div>
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-slate-400">
                        {emp.ManagerName ?? "Not assigned"}
                      </TableCell>

                      <TableCell className="whitespace-nowrap text-slate-300">
                        <div className="flex items-center gap-1">
                          <Wallet className="h-4 w-4 text-slate-500" />
                          {emp.SAL !== null
                            ? `₹${Number(emp.SAL).toLocaleString("en-IN")}`
                            : "—"}
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge
                          className={
                            emp.STATUS === "ACTIVE"
                              ? "border border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                              : "border border-red-500/20 bg-red-500/10 text-red-400"
                          }
                        >
                          {emp.STATUS ?? "UNKNOWN"}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <Badge className="border border-blue-500/20 bg-blue-500/10 text-blue-400">
                          {emp.ROLE ?? "—"}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <div className="flex justify-end gap-2">

                          <Button
                            variant="outline"
                            size="icon"
                            title="Edit employee"
                            onClick={() => handleEdit(emp)}
                            className="h-9 w-9 border-blue-500/20 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>

                          <Button
                            variant="outline"
                            size="icon"
                            title="Delete employee"
                            onClick={() => handleDeleteClick(emp)}
                            className="h-9 w-9 border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>

                        </div>
                      </TableCell>

                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={9}
                      className="h-40 text-center text-slate-500"
                    >
                      <Search className="mx-auto mb-2 h-7 w-7 opacity-50" />
                      No employees found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

          </div>
        </CardContent>
      </Card>

      {/* Edit Employee Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-slate-800 bg-[#111827] text-white sm:max-w-2xl">

          <DialogHeader>
            <DialogTitle>Edit Employee</DialogTitle>

            <DialogDescription className="text-slate-400">
              Update the employee information below.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-3 sm:grid-cols-2">

            {/* Employee Number */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Employee Number
              </label>

              <Input
                value={selectedEmployee?.EMPNO ?? ""}
                disabled
                className="border-slate-700 bg-[#0b1424] text-slate-400"
              />
            </div>

            {/* Employee Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Employee Name
              </label>

              <Input
                value={formData.ENAME}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ENAME: e.target.value,
                  })
                }
                placeholder="Enter employee name"
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Email
              </label>

              <Input
                type="email"
                value={formData.EMAIL}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    EMAIL: e.target.value,
                  })
                }
                placeholder="Enter email address"
                className={inputClass}
              />
            </div>

            {/* Job */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Job Title
              </label>

              <Input
                value={formData.JOB}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    JOB: e.target.value,
                  })
                }
                placeholder="Enter job title"
                className={inputClass}
              />
            </div>

            {/* Department */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Department
              </label>

              <select
                value={formData.DEPTNO}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    DEPTNO: e.target.value,
                  })
                }
                className={selectClass}
              >
                <option value="">Not assigned</option>

                {departmentList.map((dept) => (
                  <option key={dept.DEPTNO} value={dept.DEPTNO}>
                    {dept.DNAME ?? "Unnamed"} ({dept.DEPTNO})
                  </option>
                ))}
              </select>
            </div>

            {/* Manager */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Reporting Manager
              </label>

              <select
                value={formData.MGR}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    MGR: e.target.value,
                  })
                }
                className={selectClass}
              >
                <option value="">No manager</option>

                {employeeList
                  .filter(
                    (emp) =>
                      emp.EMPNO !== selectedEmployee?.EMPNO &&
                      emp.STATUS === "ACTIVE"
                  )
                  .map((emp) => (
                    <option key={emp.EMPNO} value={emp.EMPNO}>
                      {emp.ENAME} (#{emp.EMPNO})
                    </option>
                  ))}
              </select>
            </div>

            {/* Hire Date */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Hire Date
              </label>

              <Input
                type="date"
                value={formData.HIREDATE}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    HIREDATE: e.target.value,
                  })
                }
                className={`${inputClass} scheme-dark`}
              />
            </div>

            {/* Salary */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Salary
              </label>

              <Input
                type="number"
                min="0"
                step="0.01"
                value={formData.SAL}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    SAL: e.target.value,
                  })
                }
                placeholder="Enter salary"
                className={inputClass}
              />
            </div>

            {/* Commission */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Commission
              </label>

              <Input
                type="number"
                min="0"
                step="0.01"
                value={formData.COMM}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    COMM: e.target.value,
                  })
                }
                placeholder="Enter commission"
                className={inputClass}
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Employee Status
              </label>

              <select
                value={formData.STATUS}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    STATUS: e.target.value as EmployeeStatus,
                  })
                }
                className={selectClass}
              >
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>

            {/* Role */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Employee Role
              </label>

              <select
                value={formData.ROLE}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ROLE: e.target.value as EmployeeRole,
                  })
                }
                className={selectClass}
              >
                <option value="EMPLOYEE">Employee</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setEditOpen(false)}
              disabled={updating}
              className="border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              Cancel
            </Button>

            <Button
              onClick={handleUpdate}
              disabled={
                updating ||
                !formData.ENAME.trim() ||
                !formData.EMAIL.trim() ||
                !formData.JOB.trim()
              }
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              {updating ? "Updating..." : "Save Changes"}
            </Button>
          </DialogFooter>

        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent className="border-slate-800 bg-[#111827] text-white">

          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete Employee?
            </AlertDialogTitle>

            <AlertDialogDescription className="text-slate-400">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">
                {selectedEmployee?.ENAME}
              </span>
              {" "} (Employee No. {selectedEmployee?.EMPNO})?
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel
              disabled={deleting}
              className="border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              disabled={deleting}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {deleting ? "Deleting..." : "Delete Employee"}
            </AlertDialogAction>
          </AlertDialogFooter>

        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
}
