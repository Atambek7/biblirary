import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Избранное — Bibliotheca",
  description: "Ваши избранные книги.",
}

export default function FavoritesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
