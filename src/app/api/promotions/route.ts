import { NextResponse } from 'next/server';

type PromotionOffer = {
  id: string;
  name: string;
  description?: string;
  discountPercent?: number; // 0-100
  bonus?: string; // e.g., "Complimentary domestic flight"
  endsAt: string; // ISO timestamp
  badge?: 'POPULAR' | 'MOST_VALUED' | 'LIMITED';
};

type PromotionCategory = {
  category: 'free-consultation' | 'premium-packages' | 'travel-incentives';
  title: string;
  offers: PromotionOffer[];
};

export async function GET() {
  const now = Date.now();
  const hour = 60 * 60 * 1000;
  const day = 24 * hour;

  // Simulated dynamic promotions. In production, load from DB or CMS.
  const promotions: PromotionCategory[] = [
    {
      category: 'free-consultation',
      title: 'Free Consultation Services',
      offers: [
        {
          id: 'free-10-min',
          name: '10-minute free consultation',
          description: 'Quick video/audio session to answer initial questions.',
          endsAt: new Date(now + 6 * hour).toISOString(),
          badge: 'LIMITED'
        },
        {
          id: 'free-initial-video',
          name: 'Free initial video call',
          description: 'Meet our expert for an initial evaluation.',
          endsAt: new Date(now + 12 * hour).toISOString()
        },
        {
          id: 'complimentary-evaluation',
          name: 'Complimentary service evaluation',
          description: 'Get an expert assessment of your case at no cost.',
          endsAt: new Date(now + day).toISOString(),
          badge: 'POPULAR'
        }
      ]
    },
    {
      category: 'premium-packages',
      title: 'Premium Service Packages',
      offers: [
        {
          id: 'standard-consult',
          name: 'Standard consultation (30/60/90 minutes)',
          description: 'Flexible durations tailored to your needs.',
          discountPercent: 12,
          endsAt: new Date(now + 2 * day).toISOString(),
          badge: 'POPULAR'
        },
        {
          id: 'vip-executive',
          name: 'VIP executive consultation',
          description: 'Priority scheduling and senior expert handling.',
          discountPercent: 15,
          endsAt: new Date(now + 36 * hour).toISOString(),
          badge: 'MOST_VALUED'
        },
        {
          id: 'enterprise-solutions',
          name: 'Enterprise business solutions',
          description: 'Comprehensive, multi-entity immigration strategies.',
          discountPercent: 20,
          endsAt: new Date(now + 3 * day).toISOString()
        }
      ]
    },
    {
      category: 'travel-incentives',
      title: 'Exclusive Travel Incentives',
      offers: [
        {
          id: 'domestic-flight',
          name: 'Complimentary domestic flight',
          description: 'Included with select premium packages.',
          bonus: 'Complimentary domestic flight ticket',
          endsAt: new Date(now + 18 * hour).toISOString(),
          badge: 'LIMITED'
        },
        {
          id: 'intl-tour-discount',
          name: 'Discounted international tour packages',
          description: 'Save on curated global tour experiences.',
          discountPercent: 10,
          endsAt: new Date(now + 2 * day).toISOString()
        },
        {
          id: 'luxury-cruise',
          name: 'Luxury cruise ship offers',
          description: 'Caribbean, Mediterranean, and Asian routes available.',
          discountPercent: 8,
          endsAt: new Date(now + 30 * hour).toISOString()
        },
        {
          id: 'all-inclusive-resort',
          name: 'All-inclusive resort vacation deals',
          description: 'Premium resorts with bundled amenities.',
          discountPercent: 12,
          endsAt: new Date(now + 48 * hour).toISOString(),
          badge: 'POPULAR'
        }
      ]
    }
  ];

  return NextResponse.json({ success: true, promotions, generatedAt: new Date().toISOString() }, { status: 200 });
}

