// src/app/page.tsx
'use client';

import React, { Suspense, useRef, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useInView } from 'framer-motion';
import { ErrorBoundary } from '@/components/ErrorHandling';

// Critical above-the-fold components loaded immediately
const Navigation = dynamic(() => import('@/components/Navigation'), { 
  ssr: true,
  loading: () => <div className="h-20 bg-neutral-950/95 backdrop-blur-xl animate-pulse" />
});

const PremiumHero = dynamic(() => import('@/components/Hero-premium'), { 
  ssr: true,
  loading: () => <PremiumHeroSkeleton />
});

// Below-the-fold components with intersection observer lazy loading
const LazySection = ({ children, fallback }: { children: React.ReactNode; fallback: React.ReactNode }) => {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);
  const isInView = useInView(ref, { 
    once: true, 
    amount: 0.1,
    margin: "200px 0px -200px 0px" // Load 200px before entering viewport
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div ref={ref}>{fallback}</div>;
  }

  return (
    <div ref={ref}>
      {isInView ? children : fallback}
    </div>
  );
};

// Optimized dynamic imports with priority loading
const SmoothServices = dynamic(() => import('@/components/SmoothServices'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />
});

const ExploreAllServices = dynamic(() => import('@/components/ExploreAllServices'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />
});

const InteractiveCountryExplorer = dynamic(() => import('@/components/InteractiveCountryExplorer'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-neutral-950 to-neutral-900 animate-pulse" />
});

const SmoothAnimatedTimeline = dynamic(() => import('@/components/SmoothAnimatedTimeline'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />
});

const PremiumTestimonialsSection = dynamic(() => import('@/components/PremiumTestimonialsSection'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-neutral-950 to-neutral-900 animate-pulse" />
});

const VanhsyaDifference = dynamic(() => import('@/components/VanhsyaDifference'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />
});

const ContactSection = dynamic(() => import('@/components/ContactSection'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-neutral-950 to-neutral-900 animate-pulse" />
});

const QuickNavigationSections = dynamic(() => import('@/components/QuickNavigationSections'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-gray-50 to-gray-100 animate-pulse" />
});

const Footer = dynamic(() => import('@/components/Footer'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-neutral-950 animate-pulse" />
});

// New feature components
const ComingSoonSection = dynamic(() => import('@/components/coming-soon/ComingSoonSection'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />
});

const LotteryPromotion = dynamic(() => import('@/components/marketing/LotteryPromotion'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-purple-900 to-indigo-950 animate-pulse" />
});

const InvestorPortal = dynamic(() => import('@/components/investor/InvestorPortal'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-emerald-900 to-teal-950 animate-pulse" />
});

const CommunityFeatures = dynamic(() => import('@/components/community/CommunityFeatures'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gradient-to-b from-blue-900 to-cyan-950 animate-pulse" />
});

const FranchiseOpportunities = dynamic(() => import('@/components/marketing/FranchiseOpportunities'), {
  ssr: false,
  loading: () => <div className="h-screen bg-gradient-to-r from-green-500/10 to-emerald-500/10 animate-pulse rounded-3xl" />
});

const VanhsyaATM = dynamic(() => import('@/components/marketing/VanhsyaATM'), {
  ssr: false,
  loading: () => <div className="h-screen bg-gradient-to-r from-blue-500/10 to-cyan-500/10 animate-pulse rounded-3xl" />
});

const CasinoEntertainment = dynamic(() => import('@/components/marketing/CasinoEntertainment'), {
  ssr: false,
  loading: () => <div className="h-screen bg-gradient-to-r from-purple-500/10 to-indigo-500/10 animate-pulse rounded-3xl" />
});

const MultiLanguageCurrencyExchange = dynamic(() => import('@/components/exchange/MultiLanguageCurrencyExchange'), {
  ssr: false,
  loading: () => <div className="h-screen bg-gradient-to-r from-blue-500/10 to-cyan-500/10 animate-pulse rounded-3xl" />
});

const VanhsyaImmigrationStore = dynamic(() => import('@/components/immigration/EnhancedVanhsyaStore'), {
  loading: () => <div className="h-screen bg-gradient-to-br from-emerald-900 to-teal-900 animate-pulse" />,
  ssr: false
});

const TicketBookingSystem = dynamic(() => import('@/components/booking/TicketBookingSystem'), {
  loading: () => <div className="h-screen bg-gradient-to-br from-blue-900 to-purple-900 animate-pulse" />
});

const MultiCryptoSupport = dynamic(() => import('@/components/crypto/MultiCryptoSupport'), {
  loading: () => <div className="h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 animate-pulse rounded-3xl" />
});

const AutomatedMarketingSystem = dynamic(() => import('@/components/marketing/AutomatedMarketingSystem'), {
  ssr: false,
  loading: () => <div className="h-screen bg-gradient-to-r from-indigo-500/10 to-purple-500/10 animate-pulse rounded-3xl" />
});

const YNOCoinIntegration = dynamic(() => import('@/components/crypto/YNOCoinIntegration'), {
  ssr: false,
  loading: () => <div className="h-screen bg-gradient-to-br from-purple-900 to-indigo-900 animate-pulse rounded-3xl" />
});

// Enhanced Loading Components with reduced DOM complexity
const PremiumLoadingSkeleton = ({ className = '' }: { className?: string }) => (
  <div className={`animate-pulse bg-gradient-to-r from-purple-600/20 via-indigo-600/10 to-cyan-600/20 rounded-lg ${className}`} />
);

const PremiumHeroSkeleton = () => (
  <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-purple-950/30 to-neutral-900 flex items-center justify-center relative overflow-hidden">
    {/* Simplified background pattern for faster rendering */}
    <div className="absolute inset-0 opacity-5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-400/20 via-transparent to-transparent" />
    </div>
    
    <div className="container mx-auto px-4 z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <PremiumLoadingSkeleton className="h-8 w-64" />
          <PremiumLoadingSkeleton className="h-20 w-full" />
          <PremiumLoadingSkeleton className="h-32 w-4/5" />
          <div className="flex gap-6">
            <PremiumLoadingSkeleton className="h-14 w-40" />
            <PremiumLoadingSkeleton className="h-14 w-40" />
          </div>
          <div className="grid grid-cols-3 gap-4 pt-8">
            <PremiumLoadingSkeleton className="h-16 w-full" />
            <PremiumLoadingSkeleton className="h-16 w-full" />
            <PremiumLoadingSkeleton className="h-16 w-full" />
          </div>
        </div>
        <div className="space-y-6">
          <PremiumLoadingSkeleton className="h-80 w-full rounded-3xl" />
          <div className="grid grid-cols-2 gap-4">
            <PremiumLoadingSkeleton className="h-24 w-full rounded-xl" />
            <PremiumLoadingSkeleton className="h-24 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default function Home() {
  return (
    <ErrorBoundary>
      {/* Root Layout Container */}
      <div className="relative bg-neutral-950 text-white overflow-hidden min-h-screen">
        {/* Premium Navigation - Fixed Header */}
        <header className="relative z-50">
          <Navigation />
        </header>

        {/* Main Content Sections */}
        <main className="relative">
          {/* Hero Section - Full Viewport - Critical */}
          <section className="relative min-h-screen">
            <ErrorBoundary>
              <PremiumHero />
            </ErrorBoundary>
          </section>

          {/* Services Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />}>
                <SmoothServices />
              </Suspense>
            </section>
          </LazySection>

          {/* Explore All Services Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />}>
                <ExploreAllServices />
              </Suspense>
            </section>
          </LazySection>

          {/* Quick Navigation Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-gray-50 to-gray-100 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-gray-50 to-gray-100 animate-pulse" />}>
                <QuickNavigationSections />
              </Suspense>
            </section>
          </LazySection>

          {/* Country Explorer Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-neutral-950 to-neutral-900 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-neutral-950 to-neutral-900 animate-pulse" />}>
                <InteractiveCountryExplorer />
              </Suspense>
            </section>
          </LazySection>

          {/* Timeline Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />}>
                <SmoothAnimatedTimeline />
              </Suspense>
            </section>
          </LazySection>

          {/* Testimonials Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-neutral-950 to-neutral-900 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-neutral-950 to-neutral-900 animate-pulse" />}>
                <PremiumTestimonialsSection />
              </Suspense>
            </section>
          </LazySection>

          {/* Difference Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />}>
                <VanhsyaDifference />
              </Suspense>
            </section>
          </LazySection>

          {/* Contact Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-neutral-950 to-neutral-900 animate-pulse" />}>
            <section id="contact" className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-neutral-950 to-neutral-900 animate-pulse" />}>
                <ContactSection />
              </Suspense>
            </section>
          </LazySection>

          {/* Coming Soon Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-neutral-900 to-neutral-950 animate-pulse" />}>
                <ComingSoonSection />
              </Suspense>
            </section>
          </LazySection>

          {/* Lottery Promotion Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-purple-900 to-indigo-950 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-purple-900 to-indigo-950 animate-pulse" />}>
                <LotteryPromotion />
              </Suspense>
            </section>
          </LazySection>

          {/* Investor Portal Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-emerald-900 to-teal-950 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-emerald-900 to-teal-950 animate-pulse" />}>
                <InvestorPortal />
              </Suspense>
            </section>
          </LazySection>

          {/* Community Features Section - Lazy loaded */}
          <LazySection fallback={<div className="h-96 bg-gradient-to-b from-blue-900 to-cyan-950 animate-pulse" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-96 bg-gradient-to-b from-blue-900 to-cyan-950 animate-pulse" />}>
                <CommunityFeatures />
              </Suspense>
            </section>
          </LazySection>

          {/* Franchise Opportunities Section - Lazy loaded */}
          <LazySection fallback={<div className="h-screen bg-gradient-to-r from-green-500/10 to-emerald-500/10 animate-pulse rounded-3xl" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-screen bg-gradient-to-r from-green-500/10 to-emerald-500/10 animate-pulse rounded-3xl" />}>
                <FranchiseOpportunities />
              </Suspense>
            </section>
          </LazySection>

          {/* Vanhsya ATM Services Section - Lazy loaded */}
          <LazySection fallback={<div className="h-screen bg-gradient-to-r from-blue-500/10 to-cyan-500/10 animate-pulse rounded-3xl" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-screen bg-gradient-to-r from-blue-500/10 to-cyan-500/10 animate-pulse rounded-3xl" />}>
                <VanhsyaATM />
              </Suspense>
            </section>
          </LazySection>

          {/* Casino Entertainment Section - Lazy loaded */}
          <LazySection fallback={<div className="h-screen bg-gradient-to-r from-purple-500/10 to-indigo-500/10 animate-pulse rounded-3xl" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-screen bg-gradient-to-r from-purple-500/10 to-indigo-500/10 animate-pulse rounded-3xl" />}>
                <CasinoEntertainment />
              </Suspense>
            </section>
          </LazySection>

          {/* Multi-Language Currency Exchange Section - Lazy loaded */}
          <LazySection fallback={<div className="h-screen bg-gradient-to-r from-blue-500/10 to-cyan-500/10 animate-pulse rounded-3xl" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-screen bg-gradient-to-r from-blue-500/10 to-cyan-500/10 animate-pulse rounded-3xl" />}>
                <MultiLanguageCurrencyExchange />
              </Suspense>
            </section>
          </LazySection>

          {/* Vanhsya Immigration Store Section - Lazy loaded */}
          <LazySection fallback={<div className="h-screen bg-gradient-to-r from-emerald-500/10 to-teal-500/10 animate-pulse rounded-3xl" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-screen bg-gradient-to-r from-emerald-500/10 to-teal-500/10 animate-pulse rounded-3xl" />}>
                <VanhsyaImmigrationStore />
              </Suspense>
            </section>
          </LazySection>

          {/* Ticket Booking System Section - Lazy loaded */}
          <LazySection fallback={<div className="h-screen bg-gradient-to-br from-blue-900 to-purple-900 animate-pulse rounded-3xl" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-screen bg-gradient-to-br from-blue-900 to-purple-900 animate-pulse rounded-3xl" />}>
                <TicketBookingSystem />
              </Suspense>
            </section>
          </LazySection>

          {/* YNO Coin Integration Section - Lazy loaded */}
          <LazySection fallback={<div className="h-screen bg-gradient-to-br from-purple-900 to-indigo-900 animate-pulse rounded-3xl" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-screen bg-gradient-to-br from-purple-900 to-indigo-900 animate-pulse rounded-3xl" />}>
                <YNOCoinIntegration />
              </Suspense>
            </section>
          </LazySection>

          {/* Multi-Cryptocurrency Support */}
        <LazySection fallback={<div className="h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 animate-pulse rounded-3xl" />}>
          <section className="relative z-10">
            <Suspense fallback={<div className="h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 animate-pulse rounded-3xl" />}>
              <MultiCryptoSupport />
            </Suspense>
          </section>
        </LazySection>

        {/* Automated Marketing System */}
        <LazySection fallback={<div className="h-screen bg-gradient-to-r from-indigo-500/10 to-purple-500/10 animate-pulse rounded-3xl" />}>
            <section className="relative z-10">
              <Suspense fallback={<div className="h-screen bg-gradient-to-r from-indigo-500/10 to-purple-500/10 animate-pulse rounded-3xl" />}>
                <AutomatedMarketingSystem />
              </Suspense>
            </section>
          </LazySection>
        </main>

        {/* Footer - Lazy loaded */}
        <LazySection fallback={<div className="h-96 bg-neutral-950 animate-pulse" />}>
          <footer className="relative z-10">
            <Suspense fallback={<div className="h-96 bg-neutral-950 animate-pulse" />}>
              <Footer />
            </Suspense>
          </footer>
        </LazySection>

        {/* Simplified Global Background Effects */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-neutral-950 to-neutral-950" />
        </div>
      </div>
    </ErrorBoundary>
  );
}
