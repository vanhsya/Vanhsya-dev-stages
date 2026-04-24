import type { Metadata } from 'next'
import './globals-clean.css'
import CurrencyProviderClient from '@/components/providers/CurrencyProviderClient'
import CardStateProvider from '@/components/providers/CardStateProvider'
import AIOrchestrator from '@/components/providers/AIOrchestrator'

export const metadata: Metadata = {
  title: 'VANHSYA - Global Migration & Immigration Services',
  description: 'Expert immigration services for Canada, Australia, UK, USA, and more. Turn your migration dreams into reality with our proven success rate.',
  keywords: 'immigration, visa, migration, Canada, Australia, UK, USA, express entry, skilled worker',
  openGraph: {
    title: 'VANHSYA - Global Migration & Immigration Services',
    description: 'Expert immigration services for Canada, Australia, UK, USA, and more.',
    type: 'website',
    locale: 'en_US',
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vanhsya.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased relative">
        <AIOrchestrator>
          <CardStateProvider>
            <CurrencyProviderClient>{children}</CurrencyProviderClient>
          </CardStateProvider>
        </AIOrchestrator>
      </body>
    </html>
  )
}