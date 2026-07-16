import { NextRequest, NextResponse } from "next/server"
import { verifyToken, findUserById } from "@/lib/auth"
import { createReview, getReviewsByBookId } from "@/lib/reviews"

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
    const { bookId, rating, text } = await req.json()
    if (!bookId || !rating) {
      return NextResponse.json({ error: "bookId и rating обязательны" }, { status: 400 })
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Рейтинг от 1 до 5" }, { status: 400 })
    }

    const review = createReview(bookId, user.name, rating, text || "")
    return NextResponse.json({ review }, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const bookId = searchParams.get("bookId")

  if (!bookId) {
    return NextResponse.json({ error: "bookId обязателен" }, { status: 400 })
  }

  const reviews = getReviewsByBookId(bookId)
  return NextResponse.json({ reviews }, { status: 200 })
}