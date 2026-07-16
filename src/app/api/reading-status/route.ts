import { NextRequest, NextResponse } from "next/server"
import { verifyToken, findUserById, getUserReadingStatuses } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value
  if (!token) {
    return NextResponse.json({ statuses: [] }, { status: 200 })
  }

  const payload = verifyToken(token)
  if (!payload) {
    return NextResponse.json({ statuses: [] }, { status: 200 })
  }

  const user = findUserById(payload.id)
  if (!user) {
    return NextResponse.json({ statuses: [] }, { status: 200 })
  }

  const statuses = getUserReadingStatuses(user.id)
  return NextResponse.json({ statuses }, { status: 200 })
}