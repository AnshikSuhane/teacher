import { NextResponse } from "next/server"
import type { User } from "@/lib/data"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, role, password } = body

    if (!name || !email || !role || !password) {
      return NextResponse.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 6 characters" },
        { status: 400 }
      )
    }

    if (!["admin", "teacher"].includes(role)) {
      return NextResponse.json(
        { success: false, error: "Role must be admin or teacher" },
        { status: 400 }
      )
    }

    // In production: hash password, check email uniqueness, store in DB
    const newUser: User = {
      id: `U${Date.now()}`,
      name,
      email,
      role,
    }

    return NextResponse.json({
      success: true,
      data: {
        user: newUser,
        redirectTo: role === "admin" ? "/admin/dashboard" : "/teacher/dashboard",
      },
    })
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    )
  }
}
