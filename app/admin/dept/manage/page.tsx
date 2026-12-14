"use client";

import { useLayoutEffect, useMemo, useState } from "react";
import {
  Building2,
  Search,
  Pencil,
  Trash2,
  MapPin,
  Hash,
  X,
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
import { IDepartment } from "@/types";
import { toast } from "react-hot-toast";
import { useSearchParams } from "next/navigation";
export default function ManageDepartments() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [departmentList, setDepartmentList] = useState<IDepartment[]>([]);

  useLayoutEffect(() => {
    async function fetchDepartments() {
      try {
        const res = await fetch("/api/admin/dept/manage");
        if (res.ok) {
          const data = await res.json();
          setDepartmentList(data);
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch departments", {
          duration: 3000,
          position: "top-center",
        });
      }
    }
    fetchDepartments();
  }, []);

  const [search, setSearch] = useState("");

  const [selectedDepartment, setSelectedDepartment] =
    useState<IDepartment | null>(null);

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [formData, setFormData] = useState({
    DNAME: "",
    LOC: "",
  });

  const filteredDepartments = useMemo(() => {
    if (!id) {
      return departmentList.filter((dept) =>
        `${dept.DEPTNO} ${dept.DNAME} ${dept.LOC}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      );
    }
    return departmentList.filter((dept) => dept.DEPTNO.toString().includes(id));
  }, [departmentList, search, id]);

  // Open edit dialog
  const handleEdit = (department: IDepartment) => {
    setSelectedDepartment(department);

    setFormData({
      DNAME: department.DNAME ?? "",
      LOC: department.LOC ?? "",
    });

    setEditOpen(true);
  };

  // Save edited department (frontend state only)
  const handleUpdate = async () => {
    if (!selectedDepartment) return;

    if (!formData.DNAME.trim() || !formData.LOC.trim()) return;

    try {
      const res = await fetch("/api/admin/dept/update", {
        method: "PATCH",
        body: JSON.stringify({
          deptNo: selectedDepartment.DEPTNO,
          dname: formData.DNAME.trim(),
          loc: formData.LOC.trim(),
        }),
      });
      if (res.ok) {
        toast.success("Department updated successfully", {
          duration: 3000,
          position: "top-center",
        });
        setDepartmentList((prev) =>
          prev.map((dept) =>
            dept.DEPTNO === selectedDepartment.DEPTNO
              ? {
                  ...dept,
                  DNAME: formData.DNAME.trim().toUpperCase(),
                  LOC: formData.LOC.trim().toUpperCase(),
                }
              : dept,
          ),
        );
        setEditOpen(false);
        setSelectedDepartment(null);
      } else if (res.status === 404) {
        toast.error("Department not found", {
          duration: 3000,
          position: "top-center",
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update department", {
        duration: 3000,
        position: "top-center",
      });
    }
  };

  // Open delete confirmation
  const handleDeleteClick = (department: IDepartment) => {
    setSelectedDepartment(department);
    setDeleteOpen(true);
  };

  // Delete department (frontend state only)
  const handleDelete = async () => {
    if (!selectedDepartment) return;

    try {
      const res = await fetch("/api/admin/dept/delete", {
        method: "DELETE",
        body: JSON.stringify({
          deptNo: selectedDepartment.DEPTNO,
        }),
      });
      if (res.ok) {
        toast.success("Department deleted successfully", {
          duration: 3000,
          position: "top-center",
        });
        setDepartmentList((prev) =>
          prev.filter((dept) => dept.DEPTNO !== selectedDepartment.DEPTNO),
        );

        setDeleteOpen(false);
        setSelectedDepartment(null);
      } else if (res.status === 404) {
        toast.error("Department not found", {
          duration: 3000,
          position: "top-center",
        });
      }
    }
    catch (error) {
      console.error(error);
      toast.error("Failed to delete department", {
        duration: 3000,
        position: "top-center",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#080d17] p-5 text-slate-100 md:p-8">
      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Admin</span>
            <span>/</span>
            <span className="text-blue-400">Manage Departments</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-white">
            Manage Departments
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            View, edit and manage your organization departments.
          </p>
        </div>

        <Badge className="w-fit border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-blue-400">
          <Building2 className="mr-2 h-4 w-4" />
          {departmentList.length} Departments
        </Badge>
      </div>

      {/* Department Statistics */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <Card className="border-slate-800 bg-[#111b2d] text-white shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-blue-500/10 p-3">
              <Building2 className="h-6 w-6 text-blue-400" />
            </div>

            <div>
              <p className="text-sm text-slate-400">Total Departments</p>
              <h2 className="text-2xl font-bold">{departmentList.length}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-[#111b2d] text-white shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-purple-500/10 p-3">
              <MapPin className="h-6 w-6 text-purple-400" />
            </div>

            <div>
              <p className="text-sm text-slate-400">Unique Locations</p>
              <h2 className="text-2xl font-bold">
                {
                  new Set(departmentList.map((dept) => dept.LOC?.toLowerCase()))
                    .size
                }
              </h2>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Department Table */}
      <Card className="overflow-hidden border-slate-800 bg-[#111827] text-white shadow-none">
        <CardHeader className="gap-4 border-b border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-lg">All Departments</CardTitle>
            <CardDescription className="mt-1 text-slate-400">
              Manage existing department records.
            </CardDescription>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

            <Input
              placeholder="Search departments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-slate-700 bg-[#0b1424] pl-9 text-white placeholder:text-slate-500 focus-visible:ring-blue-500"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="max-h-137.5 overflow-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-800 bg-[#0d1627] hover:bg-[#0d1627]">
                  <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                    Department No.
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                    Department Name
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-slate-400">
                    Location
                  </TableHead>

                  <TableHead className="sticky top-0 z-20 bg-[#0d1627] text-right text-slate-400">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredDepartments.length > 0 ? (
                  filteredDepartments.map((dept) => (
                    <TableRow
                      key={dept.DEPTNO}
                      className="border-slate-800 transition-colors hover:bg-slate-800/40"
                    >
                      <TableCell>
                        <div className="flex items-center gap-2 text-slate-300">
                          <Hash className="h-4 w-4 text-slate-500" />
                          {dept.DEPTNO}
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-blue-500/10 p-2">
                            <Building2 className="h-4 w-4 text-blue-400" />
                          </div>

                          <span className="font-medium text-slate-100">
                            {dept.DNAME}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2 text-slate-400">
                          <MapPin className="h-4 w-4" />
                          {dept.LOC}
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            title="Edit department"
                            onClick={() => handleEdit(dept)}
                            className="h-9 w-9 border-blue-500/20 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>

                          <Button
                            variant="outline"
                            size="icon"
                            title="Delete department"
                            onClick={() => handleDeleteClick(dept)}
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
                      colSpan={4}
                      className="h-40 text-center text-slate-500"
                    >
                      <Search className="mx-auto mb-2 h-7 w-7 opacity-50" />
                      No departments found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Department Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="border-slate-800 bg-[#111827] text-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Department</DialogTitle>
            <DialogDescription className="text-slate-400">
              Update the department information below.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-3">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Department Number
              </label>

              <Input
                value={selectedDepartment?.DEPTNO ?? ""}
                disabled
                className="border-slate-700 bg-[#0b1424] text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Department Name
              </label>

              <Input
                value={formData.DNAME}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    DNAME: e.target.value,
                  })
                }
                placeholder="Enter department name"
                className="border-slate-700 bg-[#0b1424] text-white"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                Department Location
              </label>

              <Input
                value={formData.LOC}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    LOC: e.target.value,
                  })
                }
                placeholder="Enter department location"
                className="border-slate-700 bg-[#0b1424] text-white"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setEditOpen(false)}
              className="border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              Cancel
            </Button>

            <Button
              onClick={handleUpdate}
              disabled={!formData.DNAME.trim() || !formData.LOC.trim()}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent className="border-slate-800 bg-[#111827] text-white">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Department?</AlertDialogTitle>

            <AlertDialogDescription className="text-slate-400">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">
                {selectedDepartment?.DNAME}
              </span>
              ? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel className="border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800 hover:text-white">
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              Delete Department
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
