import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { userId, password, captcha, captchaValue } = await request.json()

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Validate required fields
    if (!userId || !password || !captcha) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Validate captcha
    if (captcha.toUpperCase() !== captchaValue) {
      return NextResponse.json({ error: "Invalid captcha" }, { status: 400 })
    }

    // Demo credentials validation - Multiple test accounts
    const demoUsers = [
      { userId: "admin", password: "admin123", name: "Administrator", role: "admin", district: "All" },
      { userId: "kolkata", password: "kol123", name: "Kolkata Admin", role: "district_admin", district: "Kolkata" },
      {
        userId: "north24",
        password: "n24123",
        name: "North 24 Parganas Admin",
        role: "district_admin",
        district: "North 24 Parganas",
      },
      {
        userId: "south24",
        password: "s24123",
        name: "South 24 Parganas Admin",
        role: "district_admin",
        district: "South 24 Parganas",
      },
    ]

    const user = demoUsers.find((u) => u.userId === userId && u.password === password)

    if (user) {
      return NextResponse.json({
        success: true,
        user: {
          id: user.userId,
          name: user.name,
          role: user.role,
          district: user.district,
          permissions: user.role === "admin" ? ["all"] : ["view", "export"],
          lastLogin: new Date().toISOString(),
        },
        token: `jwt-token-${user.userId}-${Date.now()}`,
      })
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
