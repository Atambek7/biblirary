"use client"

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react"
import { useAuth } from "./AuthContext"
import { ReadingStatusType, ReadingStatus } from "@/types/auth"

interface ReadingStatusContextType {
  statuses: ReadingStatus[]
  setStatus: (bookId: string, status: ReadingStatusType | null) => void
  getStatus: (bookId: string) => ReadingStatusType | null
  loading: boolean
}

const ReadingStatusContext = createContext<ReadingStatusContextType>({
  statuses: [],
  setStatus: () => {},
  getStatus: () => null,
  loading: true,
})

export function ReadingStatusProvider({ children }: { children: ReactNode }) {
  const [statuses, setStatuses] = useState<ReadingStatus[]>([])
  const [loaded, setLoaded] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    async function loadStatuses() {
      if (user) {
        try {
          const res = await fetch("/api/reading-status")
          const data = await res.json()
          setStatuses(data.statuses || [])
        } catch {
          const stored = localStorage.getItem("bibliotheca-reading-statuses")
          if (stored) setStatuses(JSON.parse(stored))
        }
      } else {
        try {
          const stored = localStorage.getItem("bibliotheca-reading-statuses")
          if (stored) setStatuses(JSON.parse(stored))
        } catch {}
      }
      setLoaded(true)
    }
    loadStatuses()
  }, [user])

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("bibliotheca-reading-statuses", JSON.stringify(statuses))
    }
  }, [statuses, loaded])

  const setStatus = useCallback(async (bookId: string, status: ReadingStatusType | null) => {
    if (status) {
      setStatuses((prev) => {
        const filtered = prev.filter((s) => s.bookId !== bookId)
        return [...filtered, { bookId, status }]
      })
    } else {
      setStatuses((prev) => prev.filter((s) => s.bookId !== bookId))
    }

    if (user) {
      try {
        await fetch("/api/reading-status/set", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookId, status }),
        })
      } catch {}
    }
  }, [user])

  const getStatus = useCallback((bookId: string): ReadingStatusType | null => {
    const found = statuses.find((s) => s.bookId === bookId)
    return found?.status || null
  }, [statuses])

  return (
    <ReadingStatusContext.Provider value={{ statuses, setStatus, getStatus, loading: !loaded }}>
      {children}
    </ReadingStatusContext.Provider>
  )
}

export function useReadingStatus() {
  return useContext(ReadingStatusContext)
}