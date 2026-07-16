import { NextRequest, NextResponse } from "next/server"
import { verifyToken, findUserById, setReadingStatus } from "@/lib/auth"
import { ReadingStatusType } from "@/types/auth"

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
    const { bookId, status } = await req.json()
    if (!bookId) {
      return NextResponse.json({ error: "bookId обязателен" }, { status: 400 })
    }

    const validStatuses: ReadingStatusType[] = ["reading", "read", "want_to_read"]
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json({ error: "Некорректный статус" }, { status: 400 })
    }

    setReadingStatus(user.id, bookId, status || null)
    const updatedUser = findUserById(user.id)
    return NextResponse.json(
      { statuses: updatedUser?.readingStatuses || [] },
      { status: 200 }
    )
  } catch {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}