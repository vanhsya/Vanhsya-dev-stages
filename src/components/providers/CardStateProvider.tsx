'use client'

import React, { createContext, useContext } from 'react'
import useSWR from 'swr'

type HealthCheck = { name: string; status: 'healthy' | 'degraded' | 'unhealthy'; message?: string }
type CardState = {
  health?: { status: 'healthy' | 'degraded' | 'unhealthy'; checks: HealthCheck[] }
}

const CardStateContext = createContext<CardState>({})
const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function CardStateProvider({ children }: { children: React.ReactNode }) {
  const { data: health } = useSWR('/api/health', fetcher, { refreshInterval: 15000, revalidateOnFocus: true })
  const value: CardState = {
    health: health && health.status ? { status: health.status, checks: health.checks || [] } : undefined
  }
  return <CardStateContext.Provider value={value}>{children}</CardStateContext.Provider>
}

export function useCardState() {
  return useContext(CardStateContext)
}