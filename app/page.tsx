"use client"
import { LoginForm } from "@/components/ui/login-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";

const Home = () => {
  return (
    <div>
      <Header />
      <Form />
    </div>
  )
}

const Header = () => {
  return (
    <header className="bg-gray-800 p-3 text-lg font-[arial] font-semibold">
      <h1>Employee Management System</h1>
    </header>
  )
}


const Form = () => {
  const router = useRouter();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const handleSubmit = async (data: {
    email: string,
    password: string
  }) => {
    try {
      setFormSubmitted(true);
      const res = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const data: { message: string, role: string } = await res.json();
        toast.success(data.message, {
          duration: 3000,
          position: "top-center"
        });
        if (data.role.toLowerCase() == "admin") {
          router.push("/admin");
        }
        else if (data.role.toLowerCase() == "employee") {
          router.push("/employee");
        }
        else {
          toast.error("Invalid Role", {
          duration: 3000,
          position: "top-center"
        });
        }
        setFormSubmitted(false);
      }
      else if (res.status == 401) {
        const data = await res.json();
        toast.error(data, {
          duration: 3000,
          position: "top-center"
        });
         setFormSubmitted(false);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong", {
        duration: 3000,
        position: "top-center",
      });
       setFormSubmitted(false);
    }
  }
  return (
    <div className="flex min-h-[90vh] w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm onSubmit={handleSubmit} formSubmitted={formSubmitted} />
      </div>
    </div>
  )
}

export default Home