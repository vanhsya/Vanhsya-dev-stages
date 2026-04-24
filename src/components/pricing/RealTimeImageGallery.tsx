'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface RealTimeImageGalleryProps {
  pollIntervalMs?: number;
}

type GalleryItem = { id: string; src: string; alt: string };

export const RealTimeImageGallery: React.FC<RealTimeImageGalleryProps> = ({ pollIntervalMs = 30000 }) => {
  const [items, setItems] = useState<GalleryItem[]>([
    { id: '1', src: '/images/program1.jpg', alt: 'Program 1' },
    { id: '2', src: '/images/program2.jpg', alt: 'Program 2' },
    { id: '3', src: '/images/program3.jpg', alt: 'Program 3' },
    { id: '4', src: '/images/program4.jpg', alt: 'Program 4' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => [...prev]);
    }, pollIntervalMs);
    return () => clearInterval(interval);
  }, [pollIntervalMs]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((item) => (
        <motion.div key={item.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="relative h-40 rounded-xl overflow-hidden border border-gray-200">
            <Image src={item.src} alt={item.alt} fill className="object-cover" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

