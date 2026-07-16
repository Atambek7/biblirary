import fs from "fs"
import path from "path"
import { Review } from "@/types/review"

const DB_PATH = path.join(process.cwd(), "data", "reviews.json")

function ensureDb() {
  const dir = path.dirname(DB_PATH)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DB_PATH)) fs.writeFileSync(DB_PATH, "[]", "utf-8")
}

function readReviews(): Review[] {
  ensureDb()
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"))
  } catch {
    return []
  }
}

function writeReviews(reviews: Review[]) {
  ensureDb()
  fs.writeFileSync(DB_PATH, JSON.stringify(reviews, null, 2), "utf-8")
}

export function getReviewsByBookId(bookId: string): Review[] {
  return readReviews()
    .filter((r) => r.bookId === bookId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function createReview(bookId: string, userName: string, rating: number, text: string): Review {
  const reviews = readReviews()
  const newReview: Review = {
    id: crypto.randomUUID(),
    bookId,
    userName,
    rating,
    text,
    createdAt: new Date().toISOString(),
  }
  reviews.push(newReview)
  writeReviews(reviews)
  return newReview
}

export function getAverageRating(bookId: string): { avg: number; count: number } {
  const reviews = getReviewsByBookId(bookId)
  if (reviews.length === 0) return { avg: 0, count: 0 }
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0)
  return { avg: Math.round((sum / reviews.length) * 10) / 10, count: reviews.length }
}