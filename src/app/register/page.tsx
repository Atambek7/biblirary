"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { BookOpen, Eye, EyeOff, ArrowLeft } from "lucide-react"

export default function RegisterPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (password !== confirmPassword) {
      setError("Пароли не совпадают")
      return
    }

    setLoading(true)
    const result = await register(name, email, password)
    setLoading(false)

    if (result.ok) {
      router.push("/")
    } else {
      setError(result.error || "Ошибка регистрации")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-dark-400 hover:text-gold-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">На главную</span>
        </Link>

        <div className="bg-dark-900/50 border border-dark-700/30 rounded-2xl p-8">
          <div className="flex items-center justify-center w-16 h-16 gold-gradient rounded-2xl mx-auto mb-6">
            <BookOpen className="w-8 h-8 text-dark-950" />
          </div>

          <h1 className="font-serif text-3xl font-bold text-dark-100 text-center mb-2">
            Регистрация
          </h1>
          <p className="text-dark-400 text-center mb-8">
            Создайте аккаунт в Bibliotheca
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-dark-300 text-sm mb-2">Имя</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ваше имя"
                required
                minLength={2}
                className="w-full bg-dark-800 border border-dark-600 rounded-xl px-4 py-3 text-dark-200 placeholder-dark-500 focus:outline-none focus:border-gold-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-dark-300 text-sm mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full bg-dark-800 border border-dark-600 rounded-xl px-4 py-3 text-dark-200 placeholder-dark-500 focus:outline-none focus:border-gold-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-dark-300 text-sm mb-2">Пароль</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Минимум 6 символов"
                  required
                  minLength={6}
                  className="w-full bg-dark-800 border border-dark-600 rounded-xl px-4 py-3 pr-12 text-dark-200 placeholder-dark-500 focus:outline-none focus:border-gold-500/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-dark-300 text-sm mb-2">Подтвердите пароль</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Повторите пароль"
                required
                className="w-full bg-dark-800 border border-dark-600 rounded-xl px-4 py-3 text-dark-200 placeholder-dark-500 focus:outline-none focus:border-gold-500/50 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 gold-gradient text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Регистрация..." : "Зарегистрироваться"}
            </button>
          </form>

          <p className="text-dark-400 text-sm text-center mt-6">
            Уже есть аккаунт?{" "}
            <Link href="/login" className="text-gold-400 hover:text-gold-300 transition-colors">
              Войти
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
