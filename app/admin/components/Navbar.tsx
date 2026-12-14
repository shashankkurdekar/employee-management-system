"use client";
import Link from "next/link";
import { FaRegBuilding } from "react-icons/fa";
import { LuLayoutDashboard, LuUserCog } from "react-icons/lu";
import { FiUserPlus } from "react-icons/fi";
import { GrProjects } from "react-icons/gr";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";
import { usePathname, useRouter } from "next/navigation";
import { ChevronRight, LogOut, ShieldCheck } from "lucide-react";
const Tabs = [
  {
    href: "/admin",
    title: "Dashboard",
    icon: <LuLayoutDashboard />,
  },
  {
    href: "/admin/dept/create",
    title: "Create Department",
    icon: <FaRegBuilding />,
  },
  {
    href: "/admin/dept/manage",
    title: "Manage Departments",
    icon: <FaRegBuilding />,
  },
  {
    href: "/admin/emp/create",
    title: "Create Employee",
    icon: <FiUserPlus />,
  },
  {
    href: "/admin/emp/manage",
    title: "Manage Employees",
    icon: <LuUserCog />,
  },
  {
    href: "/admin/projects/create",
    title: "Add Project",
    icon: <GrProjects />,
  },
  {
    href: "/admin/projects/manage",
    title: "Manage Projects",
    icon: <GrProjects />,
  },
  {
    href: "/admin/projects/assign",
    title: "Assign Project",
    icon: <GrProjects />,
  },
  {
    href: "/admin/projects/assign/remove",
    title: "Remove Assigned Project",
    icon: <GrProjects />,
  },
];

export default function Navbar() {
  const router = useRouter();
  const handleLogout = () => {
    const Logout = async () => {
      try {
        const res = await fetch("/api/admin/logout");
        if (res.ok) {
          router.push("/");
        } else if (res.status === 401 || res.status === 403) {
          const data = await res.json();
          toast.error(data.message, {
          duration: 3000,
          position: "top-center"
        });
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to logout", {
          duration: 3000,
          position: "top-center"
        });
      }
    };
    Swal.fire({
      titleText: "Logout",
      text: "Are you sure want to logout?",
      icon: "question",
      theme: "dark",
      showDenyButton: true,
      confirmButtonText: "Yes",
    }).then((res) => (res.isConfirmed ? Logout() : null));
  };
 const pathname = usePathname();

  return (
    <div className="flex min-h-screen w-full flex-col border-r border-slate-800 bg-[#0d1627] p-4 text-slate-100">

      {/* BRAND / ADMIN PROFILE */}
      <div className="mb-7 flex items-center gap-3 rounded-xl border border-slate-800 bg-[#111b2d] p-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
          <ShieldCheck className="size-6 text-white" />
        </div>

        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-white">
            Welcome Admin!
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Administrator
          </p>
        </div>
      </div>

      {/* NAVIGATION TITLE */}
      <div className="mb-3 px-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500">
          Main Menu
        </span>
      </div>

      {/* NAVIGATION LINKS */}
      <nav className="flex-1 space-y-1">

        {Tabs.map((tab) => {
          const active =
            pathname === tab.href ||
            (tab.href !== "/admin" &&
              pathname.startsWith(tab.href + "/"));

          return (
            <Link
              href={tab.href}
              key={tab.title}
              className={`group relative flex items-center justify-between rounded-lg px-3 py-3 text-[13px] font-medium transition-all duration-200 ${
                active
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <span className={`text-lg ${active ? "text-white" : "text-slate-400 group-hover:text-blue-400"}`}>
                  {tab.icon}
                </span>
                <span>{tab.title}</span>
              </span>

              {active && (
                <ChevronRight className="size-4 text-blue-100" />
              )}
            </Link>
          );
        })}

      </nav>

      {/* LOGOUT */}
      <div className="mt-6 border-t border-slate-800 pt-4">
        <button
          onClick={handleLogout}
          className="cursor-pointer flex w-full items-center gap-3 rounded-lg border border-red-500/10 bg-red-500/10 px-3 py-3 text-sm font-medium text-red-400 transition-all duration-200 hover:border-red-500/20 hover:bg-red-500/20 hover:text-red-300"
        >
          <LogOut className="size-4.5" />
          Logout
        </button>

        <p className="mt-4 text-center text-[10px] text-slate-600">
          Admin Management System
        </p>
      </div>

    </div>
  );
}
