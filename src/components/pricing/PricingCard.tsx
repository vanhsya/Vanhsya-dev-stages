'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

type Badge = 'POPULAR' | 'MOST_VALUED' | 'LIMITED' | undefined;

interface PricingCardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  basePrice?: number;
  ctaText: string;
  onCtaClick?: () => void;
  badge?: Badge;
  promotion?: {
    endsAt: string;
    discountPercent?: number;
    bonus?: string;
  };
}

export const PricingCard: React.FC<PricingCardProps> = ({
  title,
  description,
  imageSrc = '/images/placeholder.jpg',
  basePrice,
  ctaText,
  onCtaClick,
  badge,
  promotion
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden"
    >
      <div className="relative h-40">
        <Image src={imageSrc} alt={title} fill className="object-cover" />
        {badge && (
          <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            {badge}
          </span>
        )}
        {promotion?.discountPercent && (
          <span className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            -{promotion.discountPercent}%
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {description && <p className="mt-1 text-sm text-gray-600">{description}</p>}
        <div className="mt-3 flex items-center justify-between">
          <div className="text-gray-900 font-bold">
            {typeof basePrice === 'number' ? `$${basePrice}` : 'Contact for pricing'}
          </div>
          <button onClick={onCtaClick} className="text-sm bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700">
            {ctaText}
          </button>
        </div>
        {promotion?.endsAt && (
          <div className="mt-2 text-xs text-gray-500">Ends: {new Date(promotion.endsAt).toLocaleDateString()}</div>
        )}
        {promotion?.bonus && (
          <div className="mt-1 text-xs text-green-600">Bonus: {promotion.bonus}</div>
        )}
      </div>
    </motion.div>
  );
};

