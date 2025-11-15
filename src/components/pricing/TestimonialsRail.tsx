"use client";
import React, { useEffect, useState } from 'react';
import { logger } from '@/lib/services/logger';

type Testimonial = {
  id: string;
  name: string;
  countryFrom?: string;
  countryTo?: string;
  service?: string;
  months?: number;
  quote?: string;
};

export function TestimonialsRail({ filterService }: { filterService?: string }) {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        const res = await fetch('/api/testimonials', { cache: 'no-store' });
        const data = await res.json();
        const list = Array.isArray(data) ? data : [];
        const filtered = filterService ? list.filter((t) => (t.service || '').toLowerCase().includes(filterService.toLowerCase())) : list;
        setItems(filtered.slice(0, 6));
      } catch (e) {
        logger.warn('Testimonials fetch failed', { error: e as Error });
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [filterService]);

  if (loading) return <div className="text-sm text-gray-500">Loading testimonials…</div>;
  if (!items.length) return null;

  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((t) => (
        <div key={t.id} className="rounded-lg border bg-white dark:bg-gray-900 p-4 hover:shadow-md transition">
          <p className="text-gray-800 dark:text-gray-200 italic">“{t.quote || 'Great service and smooth process!'}”</p>
          <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
            <span className="font-semibold">{t.name}</span>
            {t.countryFrom && t.countryTo && (
              <span className="ml-2">({t.countryFrom} → {t.countryTo})</span>
            )}
            {typeof t.months === 'number' && (
              <span className="ml-2">{t.months} months</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
