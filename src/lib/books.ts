import { Book } from "@/types"
import { books } from "@/data/books"

export const coverVariants: Record<string, number> = {
  "crime-and-punishment": 0,
  "brothers-karamazov": 1,
  "idiot": 2,
  "war-and-peace": 3,
  "anna-karenina": 4,
  "resurrection": 5,
  "master-and-margarita": 6,
  "heart-of-a-dog": 7,
  "dead-souls": 8,
  "revizor": 9,
  "cherry-orchard": 0,
  "lady-with-dog": 1,
  "lolita": 2,
  "invitation-beheading": 3,
  "evgeny-onegin": 4,
  "captain-daughter": 5,
  "generation-p": 6,
  "empire-v": 7,
  "notes-underground": 8,
  "demons": 9,
  "call-of-the-wild": 0,
  "words-of-edification": 1,
}

export function getBookById(id: string): Book | undefined {
  return books.find((book) => book.id === id)
}

export function getBooksByAuthorId(authorId: string): Book[] {
  return books.filter((book) => book.authorId === authorId)
}

export function getBooksByGenre(genre: string): Book[] {
  return books.filter((book) => book.genre === genre)
}

export function getFeaturedBooks(): Book[] {
  return books.filter((book) => book.featured)
}

export function getNewReleases(): Book[] {
  return books.filter((book) => book.newRelease)
}

export function getAllGenres(): string[] {
  return [...new Set(books.map((book) => book.genre))].sort()
}

export function searchBooks(query: string): Book[] {
  const lowerQuery = query.toLowerCase()
  return books.filter(
    (book) =>
      book.title.toLowerCase().includes(lowerQuery) ||
      book.author.toLowerCase().includes(lowerQuery) ||
      book.description.toLowerCase().includes(lowerQuery)
  )
}

export function getBooksSortedByRating(): Book[] {
  return [...books].sort((a, b) => b.rating - a.rating)
}

export function getBooksSortedByYear(): Book[] {
  return [...books].sort((a, b) => b.year - a.year)
}

export function getSimilarBooks(bookId: string, genre: string, limit: number = 4): Book[] {
  return books
    .filter((b) => b.id !== bookId && b.genre === genre)
    .slice(0, limit)
}
