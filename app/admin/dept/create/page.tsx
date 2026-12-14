"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Building2, Hash, MapPin } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "react-hot-toast";

const CreateDept = () => {
  const [values, setValues] = useState({
    deptno: "",
    deptname: "",
    deptloc: "",
  });

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/dept/create", {
        method: "POST",
        body: JSON.stringify(values),
      });
      if (res.ok) {
        toast.success("Dept Created Successfully", {
          duration: 3000,
          position: "top-center",
        });
        setValues({
          deptno: "",
          deptloc: "",
          deptname: "",
        });
      } else if (res.status === 409) {
        toast.error("Department Already Exists", {
          duration: 3000,
          position: "top-center",
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to Create Department", {
        duration: 3000,
        position: "top-center",
      });
    }
  };
  return (
    <div className="min-h-[90vh] bg-[#0b1120] px-4 py-8 text-slate-100 md:px-8">
      {/* Page Header */}
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
              <Link href="/admin" className="hover:text-white">
                Dashboard
              </Link>
              <span>/</span>
              <span>Departments</span>
              <span>/</span>
              <span className="text-blue-400">Create</span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Create Department
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Add a new department to your organization.
            </p>
          </div>

          <Button
            variant="outline"
            className="border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
          >
            <Link href="/departments" className="w-full flex items-center">
              <ArrowLeft className="mr-1 size-4" />
              Back
            </Link>
          </Button>
        </div>

        <Separator className="bg-slate-800" />

        {/* Form Section */}
        <div className="mx-auto mt-12 max-w-xl">
          <Card className="border-slate-800 bg-[#111827] shadow-2xl shadow-black/20 p-5 font-mono">
            <CardHeader className="space-y-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Building2 className="size-6" />
              </div>

              <div>
                <CardTitle className="text-xl text-slate-100">
                  Department Information
                </CardTitle>

                <CardDescription className="mt-1 text-slate-400">
                  Enter the details below to create a new department.
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Department Number */}
                <div className="space-y-2">
                  <Label htmlFor="departmentNumber" className="text-slate-300">
                    Department Number
                  </Label>

                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />

                    <Input
                      id="departmentNumber"
                      placeholder="e.g. 10"
                      className="h-11 border-slate-700 bg-slate-900 pl-10 text-slate-100 placeholder:text-slate-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                      required
                      value={values.deptno}
                      onChange={(e) =>
                        setValues({ ...values, deptno: e.target.value })
                      }
                      type="text"
                      inputMode="numeric"
                      pattern="^\d*$"
                    />
                  </div>
                </div>

                {/* Department Name */}
                <div className="space-y-2">
                  <Label htmlFor="departmentName" className="text-slate-300">
                    Department Name
                  </Label>

                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />

                    <Input
                      id="departmentName"
                      placeholder="e.g. Human Resources"
                      className="h-11 border-slate-700 bg-slate-900 pl-10 text-slate-100 placeholder:text-slate-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                      required
                      value={values.deptname}
                      onChange={(e) =>
                        setValues({ ...values, deptname: e.target.value.toUpperCase() })
                      }
                      name="deptname"
                    />
                  </div>
                </div>

                {/* Department Location */}
                <div className="space-y-2">
                  <Label
                    htmlFor="departmentLocation"
                    className="text-slate-300"
                  >
                    Department Location
                  </Label>

                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />

                    <Input
                      id="departmentLocation"
                      placeholder="e.g. Bangalore"
                      className="h-11 border-slate-700 bg-slate-900 pl-10 text-slate-100 placeholder:text-slate-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                      required
                      value={values.deptloc}
                      onChange={(e) =>
                        setValues({ ...values, deptloc: e.target.value.toUpperCase() })
                      }
                      name="deptloc"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex gap-3 pt-2">
                  <Button
                    type="submit"
                    className="h-11 flex-1 bg-blue-600 font-medium text-white hover:bg-blue-500"
                  >
                    Create Department
                  </Button>

                  <Button
                    type="reset"
                    variant="outline"
                    className="h-11 border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800"
                  >
                    Reset
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <p className="mt-5 text-center text-xs text-slate-500">
            Make sure all department information is correct before submitting.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CreateDept;
