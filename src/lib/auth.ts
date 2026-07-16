import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import fs from "fs"
import path from "path"
import { User, UserPublic, ReadingStatusType } from "@/types/auth"

const JWT_SECRET = process.env.JWT_SECRET || "bibliotheca-secret-key-change-in-production-2026"
const TOKEN_EXPIRY = "7d"

const DB_PATH = path.join(process.cwd(), "data", "users.json")

function ensureDb() {
  const dir = path.dirname(DB_PATH)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DB_PATH)) fs.writeFileSync(DB_PATH, "[]", "utf-8")
}

function readUsers(): User[] {
  ensureDb()
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"))
  } catch {
    return []
  }
}

function writeUsers(users: User[]) {
  ensureDb()
  fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2), "utf-8")
}

export function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 12)
}

export function comparePassword(password: string, hash: string): boolean {
  return bcrypt.compareSync(password, hash)
}

export function generateToken(userId: string, email: string): string {
  return jwt.sign({ id: userId, email }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY })
}

export function verifyToken(token: string): { id: string; email: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { id: string; email: string }
  } catch {
    return null
  }
}

export function findUserByEmail(email: string): User | undefined {
  return readUsers().find((u) => u.email.toLowerCase() === email.toLowerCase())
}

export function findUserById(id: string): User | undefined {
  return readUsers().find((u) => u.id === id)
}

export function createUser(name: string, email: string, password: string): User {
  const users = readUsers()
  const newUser: User = {
    id: crypto.randomUUID(),
    name,
    email: email.toLowerCase(),
    password: hashPassword(password),
    favorites: [],
    readingStatuses: [],
    createdAt: new Date().toISOString(),
  }
  users.push(newUser)
  writeUsers(users)
  return newUser
}

export function toPublicUser(user: User): UserPublic {
  const { password: _, ...publicUser } = user
  return publicUser
}

export function addFavorite(userId: string, bookId: string): boolean {
  const users = readUsers()
  const idx = users.findIndex((u) => u.id === userId)
  if (idx === -1) return false
  if (!users[idx].favorites.includes(bookId)) {
    users[idx].favorites.push(bookId)
    writeUsers(users)
  }
  return true
}

export function removeFavorite(userId: string, bookId: string): boolean {
  const users = readUsers()
  const idx = users.findIndex((u) => u.id === userId)
  if (idx === -1) return false
  users[idx].favorites = users[idx].favorites.filter((id) => id !== bookId)
  writeUsers(users)
  return true
}

export function getUserFavorites(userId: string): string[] {
  const user = readUsers().find((u) => u.id === userId)
  return user?.favorites || []
}

export function setReadingStatus(userId: string, bookId: string, status: ReadingStatusType | null): boolean {
  const users = readUsers()
  const idx = users.findIndex((u) => u.id === userId)
  if (idx === -1) return false
  if (!users[idx].readingStatuses) users[idx].readingStatuses = []
  users[idx].readingStatuses = users[idx].readingStatuses.filter((s: { bookId: string }) => s.bookId !== bookId)
  if (status) {
    users[idx].readingStatuses.push({ bookId, status })
  }
  writeUsers(users)
  return true
}

export function getUserReadingStatuses(userId: string): { bookId: string; status: ReadingStatusType }[] {
  const user = readUsers().find((u) => u.id === userId)
  return user?.readingStatuses || []
}
