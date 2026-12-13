import type { Metadata } from "next";
import "@/app/globals.css";
import Navbar from "./components/Navbar";
import { Suspense } from "react";
import { PuffLoader } from "react-spinners";
export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="w-full h-screen flex justify-center items-center">
          <PuffLoader color="#36d7b7" />
        </div>
      }
    >
      <div className="grid grid-cols-[20%_75%] gap-6">
        <Navbar />
        <div className="p-3">
          {children}
        </div>
      </div>
    </Suspense>
  );
}