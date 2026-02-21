import { NextResponse } from "next/server"
import { demoUsers } from "@/lib/data"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, role } = body

    if (!email || !role) {
      return NextResponse.json(
        { success: false, error: "Email and role are required" },
        { status: 400 }
      )
    }

    // Find demo user by email and role
    const user = demoUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role
    )

    if (!user) {
      return NextResponse.json(
        { success: false, error: `No ${role} account found with this email.` },
        { status: 401 }
      )
    }

    // In production, this would validate password hash and create a session/JWT
    return NextResponse.json({
      success: true,
      data: {
        user,
        redirectTo: user.role === "admin" ? "/admin/dashboard" : "/teacher/dashboard",
      },
    })
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    )
  }
}
