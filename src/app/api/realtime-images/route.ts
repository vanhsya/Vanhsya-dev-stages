import { NextResponse } from 'next/server';

// Simple in-memory set simulating a dynamic image catalog.
// In real deployments, replace with DB/storage or CMS lookups.
const CATALOG = [
  {
    id: 'svc-1',
    src: '/images/service1.jpg',
    alt: 'Personal consultation session',
    title: 'Free Consultation',
    category: 'consultation',
  },
  {
    id: 'svc-2',
    src: '/images/service2.jpg',
    alt: 'Standard package briefing',
    title: 'Standard Package',
    category: 'premium',
  },
  {
    id: 'svc-3',
    src: '/images/service3.jpg',
    alt: 'VIP package lounge experience',
    title: 'VIP Package',
    category: 'premium',
  },
  {
    id: 'svc-4',
    src: '/images/service4.jpg',
    alt: 'Enterprise strategy workshop',
    title: 'Enterprise Package',
    category: 'enterprise',
  },
  {
    id: 'travel-1',
    src: '/images/program1.jpg',
    alt: 'Travel incentive beach resort',
    title: 'Travel Incentive A',
    category: 'travel',
  },
  {
    id: 'travel-2',
    src: '/images/program2.jpg',
    alt: 'City skyline premium stay',
    title: 'Travel Incentive B',
    category: 'travel',
  },
];

export async function GET() {
  // Simulate a lastUpdated field to allow clients to detect changes.
  // In real-time scenarios, update this when content changes.
  const lastUpdated = Date.now();

  return NextResponse.json(
    {
      success: true,
      lastUpdated,
      images: CATALOG,
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}

