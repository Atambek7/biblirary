import { NextRequest, NextResponse } from "next/server"
import { registerSchema } from "@/types/auth"
import { findUserByEmail, createUser, generateToken, toPublicUser } from "@/lib/auth"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const validation = registerSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      )
    }

    const { name, email, password } = validation.data

    const existing = findUserByEmail(email)
    if (existing) {
      return NextResponse.json(
        { error: "Пользователь с таким email уже существует" },
        { status: 409 }
      )
    }

    const user = createUser(name, email, password)
    const token = generateToken(user.id, user.email)

    const response = NextResponse.json(
      { user: toPublicUser(user) },
      { status: 201 }
    )

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    })

    return response
  } catch {
    return NextResponse.json(
      { error: "Ошибка сервера" },
      { status: 500 }
    )
  }
}
