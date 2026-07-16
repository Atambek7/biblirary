"use client"

import { BookOpen } from "lucide-react"

interface BookCoverProps {
  title: string
  author: string
  variant: number
  className?: string
}

const coverColors = [
  { bg: "from-amber-900 to-amber-950", accent: "text-amber-300", border: "border-amber-700/50", line: "bg-amber-600/40" },
  { bg: "from-blue-900 to-blue-950", accent: "text-blue-300", border: "border-blue-700/50", line: "bg-blue-600/40" },
  { bg: "from-emerald-900 to-emerald-950", accent: "text-emerald-300", border: "border-emerald-700/50", line: "bg-emerald-600/40" },
  { bg: "from-red-900 to-red-950", accent: "text-red-300", border: "border-red-700/50", line: "bg-red-600/40" },
  { bg: "from-purple-900 to-purple-950", accent: "text-purple-300", border: "border-purple-700/50", line: "bg-purple-600/40" },
  { bg: "from-slate-800 to-slate-950", accent: "text-slate-300", border: "border-slate-600/50", line: "bg-slate-500/40" },
  { bg: "from-yellow-900 to-yellow-950", accent: "text-yellow-300", border: "border-yellow-700/50", line: "bg-yellow-600/40" },
  { bg: "from-teal-900 to-teal-950", accent: "text-teal-300", border: "border-teal-700/50", line: "bg-teal-600/40" },
  { bg: "from-rose-900 to-rose-950", accent: "text-rose-300", border: "border-rose-700/50", line: "bg-rose-600/40" },
  { bg: "from-indigo-900 to-indigo-950", accent: "text-indigo-300", border: "border-indigo-700/50", line: "bg-indigo-600/40" },
]

const coverPatterns = [
  "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.08) 0%, transparent 50%)",
  "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%, rgba(255,255,255,0.03) 100%)",
  "radial-gradient(ellipse at 70% 80%, rgba(255,255,255,0.06) 0%, transparent 60%)",
  "linear-gradient(to bottom, rgba(255,255,255,0.04) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.04) 100%)",
  "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 70%)",
]

export default function BookCover({ title, author, variant, className = "" }: BookCoverProps) {
  const colorIndex = Number.isFinite(variant)
    ? ((variant % coverColors.length) + coverColors.length) % coverColors.length
    : 0
  const patternIndex = Number.isFinite(variant)
    ? ((variant % coverPatterns.length) + coverPatterns.length) % coverPatterns.length
    : 0

  const colors = coverColors[colorIndex]
  const pattern = coverPatterns[patternIndex]

  return (
    <div
      className={`relative bg-gradient-to-br ${colors.bg} border ${colors.border} overflow-hidden ${className}`}
      style={{
        backgroundImage: pattern,
      }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <div className={`w-8 h-px ${colors.line} mb-6`} />

        <BookOpen className={`w-6 h-6 ${colors.accent} mb-4 opacity-60`} />

        <h3 className="font-serif text-lg leading-tight text-white/90 mb-3 px-1">
          {title}
        </h3>

        <div className={`w-12 h-px ${colors.line} my-3`} />

        <p className={`text-xs ${colors.accent} opacity-70 uppercase tracking-widest`}>
          {author}
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  )
}
