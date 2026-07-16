import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "bibliotheca-secret-key-change-in-production-2026"

export function verifyTokenEdge(token: string): { id: string; email: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { id: string; email: string }
  } catch {
    return null
  }
}
