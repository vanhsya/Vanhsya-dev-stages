'use client'

import { useEffect } from 'react'

let initialized = false

export default function AIOrchestrator({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (initialized) return
    initialized = true
    const interval = setInterval(async () => {
      try {
        await fetch('/api/health')
      } catch {}
    }, 20000)
    return () => clearInterval(interval)
  }, [])
  return <>{children}</>
}