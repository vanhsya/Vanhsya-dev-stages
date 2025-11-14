"use client";
import { useEffect, useState } from 'react';
import ScratchCard from '@/components/scratch-card/ScratchCard';
import { motion } from 'framer-motion';

export default function ScratchAndWinPage() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const key = 'voucherShown';
    const seen = typeof window !== 'undefined' ? localStorage.getItem(key) : null;
    if (!seen) {
      localStorage.setItem(key, 'true');
      setShown(true);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-purple-700 mb-6"
        >
          Scratch & Win: Migration Services Voucher
        </motion.h1>
        <p className="text-gray-600 mb-8">Scratch the card to reveal your prize. Discounts (10–20%) or service rewards like free consultation and priority scheduling. Your unique code must match to claim.</p>
        <ScratchCard onRevealed={(prize) => {
          // Immediately apply discount locally (placeholder integration)
          if (prize.discount) {
            localStorage.setItem('appliedDiscount', String(prize.discount));
          }
        }} />
      </div>
    </div>
  );
}

