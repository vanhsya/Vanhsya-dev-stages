'use client'

import React from 'react'
import { CurrencyProvider } from '@/components/CurrencySelector'
import { ToastProvider } from '@/contexts/ToastContext'
import { LoadingProvider } from '@/contexts/LoadingContext'
import { AuthProvider } from '@/contexts/AuthContext'
import { ErrorBoundary } from '@/components/ErrorHandling'

export default function CurrencyProviderClient({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <LoadingProvider>
          <ToastProvider>
            <CurrencyProvider>{children}</CurrencyProvider>
          </ToastProvider>
        </LoadingProvider>
      </AuthProvider>
    </ErrorBoundary>
  )
}