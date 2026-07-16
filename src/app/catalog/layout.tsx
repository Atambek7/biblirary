import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Каталог — Bibliotheca",
  description: "Полный каталог книг. Фильтры по жанрам, авторам, рейтингу.",
}

export default function CatalogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
