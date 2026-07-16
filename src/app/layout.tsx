import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/context/AuthContext"
import { FavoritesProvider } from "@/context/FavoritesContext"
import { ReadingStatusProvider } from "@/context/ReadingStatusContext"
import { ToastProvider } from "@/context/ToastContext"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ScrollToTop from "@/components/ScrollToTop"

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Bibliotheca — Книжный каталог",
  description: "Премиальный каталог книг. Откройте для себя лучшие произведения мировой литературы.",
  openGraph: {
    title: "Bibliotheca — Книжный каталог",
    description: "Премиальный каталог книг. Откройте для себя лучшие произведения мировой литературы.",
    type: "website",
    locale: "ru_RU",
    siteName: "Bibliotheca",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bibliotheca — Книжный каталог",
    description: "Премиальный каталог книг. Откройте для себя лучшие произведения мировой литературы.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={`${playfair.variable} ${inter.variable} font-sans bg-dark-950 text-dark-100 antialiased`}>
        <AuthProvider>
          <FavoritesProvider>
            <ReadingStatusProvider>
              <ToastProvider>
                <Header />
                <main className="min-h-screen">{children}</main>
                <Footer />
                <ScrollToTop />
              </ToastProvider>
            </ReadingStatusProvider>
          </FavoritesProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
