"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  ShieldCheck,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  Users,
  Building2,
  BriefcaseBusiness,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Home = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter your email and password");
      return;
    }

    try {
      setFormSubmitted(true);

      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(
          typeof data === "string"
            ? data
            : data.message || "Invalid email or password",
          {
            duration: 3000,
            position: "top-center",
          },
        );
        return;
      }

      toast.success(data.message, {
        duration: 3000,
        position: "top-center",
      });

      const role = data.role?.toLowerCase();

      if (role === "admin") {
        router.push("/admin");
      } else if (role === "employee") {
        router.push("/employee");
      } else {
        toast.error("Invalid Role");
      }
    } catch (error) {
      console.error(error);

      toast.error("Something went wrong. Please try again.", {
        duration: 3000,
        position: "top-center",
      });
    } finally {
      setFormSubmitted(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080d18] p-4 text-white sm:p-8">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] shadow-2xl lg:grid-cols-2">
        {/* Left Section */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-[#142d59] via-[#102344] to-[#101827] p-10 lg:flex">
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full border border-blue-400/10" />
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-blue-400/10" />

          {/* Brand */}
          <div className="relative flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-3 shadow-lg shadow-blue-600/20">
              <ShieldCheck className="h-7 w-7 text-white" />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-wide">EMS</h1>
              <p className="text-xs text-blue-200/70">
                Employee Management System
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative my-12">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1.5 text-xs text-blue-200">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Workforce Management Platform
            </div>

            <h2 className="max-w-md text-4xl font-bold leading-tight tracking-tight">
              Manage your workforce{" "}
              <span className="text-blue-400">smarter.</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              A centralized platform to manage employees, departments and
              projects efficiently.
            </p>

            {/* Feature Cards */}
            <div className="mt-10 space-y-4">
              {[
                {
                  icon: Users,
                  title: "Employee Management",
                  desc: "Organize your workforce.",
                },
                {
                  icon: Building2,
                  title: "Department Management",
                  desc: "Manage departments easily.",
                },
                {
                  icon: BriefcaseBusiness,
                  title: "Project Management",
                  desc: "Track and assign projects.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/4 p-4 backdrop-blur-sm"
                >
                  <div className="rounded-lg bg-blue-500/15 p-3">
                    <item.icon className="h-5 w-5 text-blue-400" />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="relative text-xs text-slate-500">
            © {new Date().getFullYear()} Employee Management System. All rights
            reserved.
          </p>
        </section>

        {/* Right Section */}
        <section className="flex min-h-150 flex-col justify-center p-6 sm:p-10 lg:p-12">
          {/* Mobile Brand */}
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div className="rounded-xl bg-blue-600 p-3">
              <ShieldCheck className="h-7 w-7 text-white" />
            </div>

            <div>
              <h1 className="font-bold">EMS</h1>
              <p className="text-xs text-slate-400">
                Employee Management System
              </p>
            </div>
          </div>

          <div className="mb-8">
            <p className="mb-3 text-sm font-medium text-blue-400">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-white">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Enter your credentials below to access your account.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-slate-300"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                  className="h-12 border-slate-700 bg-[#0b1424] pl-11 text-white placeholder:text-slate-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-slate-300"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="h-12 border-slate-700 bg-[#0b1424] pl-11 pr-12 text-white placeholder:text-slate-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={formSubmitted}
              className="h-12 w-full bg-blue-600 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-60"
            >
              {formSubmitted ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to your account
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-10 border-t border-slate-800 pt-6">
            <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Secure authentication
            </div>

            <p className="mt-3 text-center text-xs text-slate-600">
              Authorized personnel only.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Home;
