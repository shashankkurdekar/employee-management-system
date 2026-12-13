import { requireAdmin } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const auth = await requireAdmin();

    if (!auth.success) {
      return auth.response;
    }

    const cookieStore = await cookies();
    cookieStore.delete("token");

    return NextResponse.json("Logout Successfull", { status: 200 })
    
  } catch (error) {
    console.error(error);
    return NextResponse.json("Internal Server Error", { status: 500 });
  }
}
