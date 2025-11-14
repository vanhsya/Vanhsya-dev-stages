"use client";
import Image from 'next/image';
import React from 'react';
import { CountdownTimer } from './CountdownTimer';

type Badge = 'POPULAR' | 'MOST_VALUED' | 'LIMITED' | undefined;

export interface PricingCardProps {
  title: string;
  description?: string;
  basePrice?: number; // numeric for dynamic calculation
  imageSrc: string;
  ctaText: string;
  onCtaClick?: () => void;
  hoverHighlight?: boolean;
  badge?: Badge;
  promotion?: {
    discountPercent?: number;
    bonus?: string;
    endsAt?: string;
  };
}

export function PricingCard(props: PricingCardProps) {
  const { title, description, basePrice, imageSrc, ctaText, onCtaClick, hoverHighlight = true, badge, promotion } = props;
  const discounted = basePrice && promotion?.discountPercent ? Math.round(basePrice * (1 - promotion.discountPercent / 100)) : basePrice;

  return (
    <div className={`group rounded-xl border shadow-sm bg-white dark:bg-gray-900 overflow-hidden transition ${hoverHighlight ? 'hover:shadow-lg hover:-translate-y-0.5' : ''}`}>
      <div className="relative h-40 w-full">
        <Image src={imageSrc} alt={title} fill className="object-cover" />
        {badge && (
          <span className={`absolute top-3 left-3 text-xs px-2 py-1 rounded font-semibold ${badge === 'MOST_VALUED' ? 'bg-purple-600 text-white' : badge === 'POPULAR' ? 'bg-blue-600 text-white' : 'bg-yellow-500 text-black'}`}>{badge.replace('_', ' ')}</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
        {description && <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{description}</p>}

        {typeof basePrice === 'number' ? (
          <div className="mt-3 flex items-baseline gap-2">
            {promotion?.discountPercent ? (
              <>
                <span className="text-2xl font-extrabold text-green-600">${discounted}</span>
                <span className="line-through text-gray-400">${basePrice}</span>
                <span className="text-xs text-green-700">Save {promotion.discountPercent}%</span>
              </>
            ) : (
              <span className="text-2xl font-extrabold">${basePrice}</span>
            )}
          </div>
        ) : (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-2xl font-extrabold">Free</span>
          </div>
        )}

        {promotion?.bonus && (
          <div className="mt-2 text-xs inline-flex items-center gap-1 rounded bg-teal-50 text-teal-800 px-2 py-1">
            <span className="font-semibold">Bonus</span>
            <span>{promotion.bonus}</span>
          </div>
        )}

        {promotion?.endsAt && (
          <div className="mt-2">
            <CountdownTimer endsAt={promotion.endsAt} />
          </div>
        )}

        <button
          className="mt-4 w-full rounded-md bg-blue-600 text-white py-2 font-semibold hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
          onClick={onCtaClick}
        >
          {ctaText}
        </button>
      </div>
    </div>
  );
}

