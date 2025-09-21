import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { LoadingProvider } from '@/contexts/LoadingContext';
import { ToastProvider } from '@/contexts/ToastContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { CurrencyProvider } from '@/contexts/CurrencyContext';
import { SpellCheckProvider } from '@/components/SpellCheckProvider';
import { PageTransition } from '@/components/PageTransition';
import { ChatWidget } from '@/components/ChatWidget';
import { LoadingInitializer } from '@/components/LoadingInitializer';
import { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.vanhsyaglobal.com'),
  title: "VANHSYA Global Migration - Expert Migration & Visa Services Worldwide",
  description: "VANHSYA Global Migration - Your trusted migration partner. Expert guidance for work, study, family, and business visas with transparent pricing and verified success rates.",
  keywords: "migration, visa, work visa, study visa, migration services, visa consultation, immigration lawyer, family visa, business visa, permanent residence, global migration, visa processing, immigration consultant",
  authors: [{ name: "VANHSYA Global Migration" }],
  robots: "index, follow",
  openGraph: {
    title: "VANHSYA Global Migration - Expert Migration & Visa Services Worldwide",
    description: "VANHSYA Global Migration - Your trusted migration partner. Where your journey begins - safely, securely, and supported. Real migration. Real guidance. Real results.",
    url: "https://www.vanhsyaglobal.com/",
    siteName: "VANHSYA Global Migration",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VANHSYA Global Migration - Your trusted migration partner"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "VANHSYA Global Migration - Expert Migration Services",
    description: "VANHSYA Global Migration - Your trusted migration partner. Professional guidance for worldwide migration.",
    images: ["/images/og-image.jpg"]
  },
  alternates: {
    canonical: "https://www.vanhsyaglobal.com/"
  },
  verification: {
    google: "your-google-verification-code-here"
  },
  // Enhanced mobile support
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'VANHSYA Global',
  },
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
  },
};

// Enhanced viewport configuration for all devices
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: 'swap',
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-space-grotesk",
  display: 'swap',
  preload: true,
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        {/* Enhanced mobile support */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="VANHSYA Global" />
        
        {/* Touch icons for all devices */}
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />






        <link rel="icon" type="image/png" sizes="32x32" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* Preload critical resources */}
        <link rel="preload" href="/images/logo.png" as="image" type="image/png" />
        
        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900 scroll-smooth overflow-x-hidden">
        <ErrorBoundary>
          <LoadingProvider>
            <ToastProvider>
              <AuthProvider>
                <CurrencyProvider>
                  <SpellCheckProvider>
                    <PageTransition>
                      <main className="min-h-screen">
                        {children}
                      </main>
                    </PageTransition>
                    <ChatWidget />
                    <LoadingInitializer />
                  </SpellCheckProvider>
                </CurrencyProvider>
              </AuthProvider>
            </ToastProvider>
          </LoadingProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
