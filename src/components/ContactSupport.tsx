'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

interface ContactSupportProps {
  variant?: 'floating' | 'inline';
  className?: string;
}

export default function ContactSupport({ variant = 'inline', className = '' }: ContactSupportProps) {
  const base = 'inline-flex items-center px-4 py-2 rounded-lg font-semibold transition-colors duration-200';
  const style =
    variant === 'floating'
      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg'
      : 'bg-neutral-200 text-neutral-800 hover:bg-neutral-300';

  return (
    <motion.a
      href="/contact"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${base} ${style} ${className}`}
    >
      <Phone className="w-4 h-4 mr-2" />
      Contact Support
    </motion.a>
  );
}

