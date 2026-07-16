import { z } from "zod"

export const registerSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа").max(50),
  email: z.string().email("Некорректный email"),
  password: z.string().min(6, "Пароль должен содержать минимум 6 символов"),
})

export const loginSchema = z.object({
  email: z.string().email("Некорректный email"),
  password: z.string().min(1, "Введите пароль"),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>

export type ReadingStatusType = "reading" | "read" | "want_to_read"

export interface ReadingStatus {
  bookId: string
  status: ReadingStatusType
}

export interface User {
  id: string
  name: string
  email: string
  password: string
  favorites: string[]
  readingStatuses: ReadingStatus[]
  createdAt: string
}

export interface UserPublic {
  id: string
  name: string
  email: string
  favorites: string[]
  readingStatuses: ReadingStatus[]
  createdAt: string
}
