'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { PricingCard } from '@/components/pricing/PricingCard';
import { PriceComparisonChart } from '@/components/pricing/PriceComparisonChart';
import { TestimonialsRail } from '@/components/pricing/TestimonialsRail';
import { logger } from '@/lib/services/logger';
import { RealTimeImageGallery } from '@/components/pricing/RealTimeImageGallery';

type PromotionOffer = {
  id: string;
  name: string;
  description?: string;
  discountPercent?: number;
  bonus?: string;
  endsAt: string;
  badge?: 'POPULAR' | 'MOST_VALUED' | 'LIMITED';
};

type PromotionCategory = {
  category: 'free-consultation' | 'premium-packages' | 'travel-incentives';
  title: string;
  offers: PromotionOffer[];
};

export default function PricingPage() {
  const [promotions, setPromotions] = useState<PromotionCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch('/api/promotions', { cache: 'no-store' });
        const data = await res.json();
        if (active && data?.success) setPromotions(data.promotions || []);
      } catch (e) {
        logger.warn('Failed to fetch promotions', { error: e as Error });
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    const id = setInterval(load, 30000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  const freePromos = useMemo(() => promotions.find(p => p.category === 'free-consultation'), [promotions]);
  const premiumPromos = useMemo(() => promotions.find(p => p.category === 'premium-packages'), [promotions]);
  const travelPromos = useMemo(() => promotions.find(p => p.category === 'travel-incentives'), [promotions]);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-black dark:to-gray-900" />
        <div className="relative mx-auto max-w-7xl px-6 py-16">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">Transparent Pricing & Exclusive Offers</h1>
          <p className="mt-2 text-gray-700 dark:text-gray-300">Real-time promotions, professional imagery, and clear tiers designed for individuals and businesses.</p>
          <div className="mt-6">
            <Link href="#packages" className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 font-medium text-white shadow hover:bg-blue-700">Explore Packages</Link>
          </div>
        </div>
      </section>

      {/* Live, real-time image gallery */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <RealTimeImageGallery pollIntervalMs={10000} />
      </section>

      {/* Free Consultation Services */}
      <section className="mx-auto max-w-7xl px-6 py-10" id="consultation">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Free Consultation Services</h2>
          <Link href="/contact" className="text-blue-600 hover:underline">Contact Us</Link>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {freePromos?.offers?.map((offer) => (
            <PricingCard
              key={offer.id}
              title={offer.name}
              description={offer.description}
              imageSrc="/images/service1.jpg"
              ctaText="Book Free Session"
              onCtaClick={() => { window.location.href = '/contact'; }}
              badge={offer.badge}
              promotion={{ endsAt: offer.endsAt }}
            />
          ))}
          {!loading && !freePromos && (
            <div className="col-span-full text-gray-600 dark:text-gray-300">No current promotions. Check back soon.</div>
          )}
        </div>
        <div className="mt-8">
          <TestimonialsRail filterService="consultation" />
        </div>
      </section>

      {/* Premium Service Packages */}
      <section className="mx-auto max-w-7xl px-6 py-10" id="packages">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Premium Service Packages</h2>
        <p className="mt-1 text-gray-700 dark:text-gray-300">Flexible packages for deeper guidance and end-to-end solutions.</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {premiumPromos?.offers?.map((offer, idx) => (
            <PricingCard
              key={offer.id}
              title={offer.name}
              description={offer.description}
              basePrice={idx === 0 ? 89 : idx === 1 ? 299 : 999}
              imageSrc={idx === 0 ? '/images/service2.jpg' : idx === 1 ? '/images/service3.jpg' : '/images/service4.jpg'}
              ctaText={idx === 2 ? 'Contact Enterprise Team' : 'Book Now'}
              onCtaClick={() => { if (idx === 2) window.location.href = '/contact'; else window.location.href = '/services'; }}
              badge={offer.badge}
              promotion={{ endsAt: offer.endsAt, discountPercent: offer.discountPercent }}
            />
          ))}
        </div>
        <div className="mt-8">
          <PriceComparisonChart
            rows={[
              { feature: 'Initial assessment', free: true, standard: true, vip: true, enterprise: true },
              { feature: 'Priority scheduling', free: false, standard: false, vip: true, enterprise: true },
              { feature: 'Dedicated case lead', free: false, standard: true, vip: true, enterprise: true },
              { feature: 'Comprehensive documentation', free: false, standard: true, vip: true, enterprise: true },
              { feature: 'Corporate strategy', free: false, standard: false, vip: false, enterprise: true }
            ]}
          />
        </div>
        <div className="mt-8">
          <TestimonialsRail filterService="premium" />
        </div>
      </section>

      {/* Exclusive Travel Incentives */}
      <section className="mx-auto max-w-7xl px-6 py-10" id="travel">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Exclusive Travel Incentives</h2>
        <p className="mt-1 text-gray-700 dark:text-gray-300">Enhance your journey with curated travel perks.</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {travelPromos?.offers?.map((offer, idx) => (
            <PricingCard
              key={offer.id}
              title={offer.name}
              description={offer.description}
              basePrice={undefined}
              imageSrc={idx === 0 ? '/images/program1.jpg' : idx === 1 ? '/images/program2.jpg' : idx === 2 ? '/images/program3.jpg' : '/images/program4.jpg'}
              ctaText="Explore Offers"
              onCtaClick={() => { window.location.href = '/services'; }}
              badge={offer.badge}
              promotion={{ endsAt: offer.endsAt, discountPercent: offer.discountPercent, bonus: offer.bonus }}
            />
          ))}
        </div>
        <div className="mt-8">
          <TestimonialsRail filterService="travel" />
        </div>
      </section>
    </main>
  );
}
