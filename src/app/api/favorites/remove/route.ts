import { NextRequest, NextResponse } from "next/server"
import { verifyToken, findUserById, removeFavorite } from "@/lib/auth"

export async function POST(req: NextRequest) {
  const token = req.cookies.get("token")?.value
  if (!token) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 })
  }

  const payload = verifyToken(token)
  if (!payload) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 })
  }

  const user = findUserById(payload.id)
  if (!user) {
    return NextResponse.json({ error: "Пользователь не найден" }, { status: 404 })
  }

  try {
    const { bookId } = await req.json()
    if (!bookId) {
      return NextResponse.json({ error: "bookId обязателен" }, { status: 400 })
    }

    removeFavorite(user.id, bookId)
    const updatedUser = findUserById(user.id)
    return NextResponse.json(
      { favorites: updatedUser?.favorites || [] },
      { status: 200 }
    )
  } catch {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}