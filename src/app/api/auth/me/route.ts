import { NextRequest, NextResponse } from "next/server"
import { verifyToken, findUserById, toPublicUser } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value
  if (!token) {
    return NextResponse.json({ user: null }, { status: 200 })
  }

  const payload = verifyToken(token)
  if (!payload) {
    return NextResponse.json({ user: null }, { status: 200 })
  }

  const user = findUserById(payload.id)
  if (!user) {
    return NextResponse.json({ user: null }, { status: 200 })
  }

  return NextResponse.json({ user: toPublicUser(user) }, { status: 200 })
}
