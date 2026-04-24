'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TestimonialsRailProps {
  filterService?: string;
}

export const TestimonialsRail: React.FC<TestimonialsRailProps> = ({ filterService }) => {
  const items = [
    { name: 'Sarah', text: 'Great consultation and guidance!', service: 'consultation' },
    { name: 'Ahmed', text: 'Premium package was worth it.', service: 'premium' },
    { name: 'Maria', text: 'Loved the travel incentives!', service: 'travel' }
  ].filter(i => !filterService || i.service === filterService);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((i, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-gray-200 bg-white p-4"
        >
          <div className="text-gray-900 font-semibold">{i.name}</div>
          <div className="text-gray-600 text-sm">{i.text}</div>
        </motion.div>
      ))}
    </div>
  );
};

