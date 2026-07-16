export interface Author {
  id: string
  name: string
  bio: string
  avatar: string
  birthYear: number
  deathYear: number | null
  nationality: string
  bookCount: number
}

export interface Book {
  id: string
  title: string
  author: string
  authorId: string
  description: string
  cover: string
  genre: string
  year: number
  pages: number
  rating: number
  reviewsCount: number
  language: string
  isbn: string
  publisher: string
  featured?: boolean
  newRelease?: boolean
}

export interface Collection {
  id: string
  title: string
  description: string
  bookIds: string[]
  icon: string
}
