'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, HomeIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

interface BackNavigationProps {
  title?: string;
  showHome?: boolean;
  className?: string;
  customBackPath?: string;
  currentPage?: string;
  customBackUrl?: string;
  customBackLabel?: string;
}

export default function BackNavigation({ 
  title = 'Go Back', 
  showHome = true, 
  className = '',
  customBackPath,
  currentPage,
  customBackUrl,
  customBackLabel
}: BackNavigationProps) {
  const router = useRouter();

  const handleBack = () => {
    if (customBackUrl) {
      router.push(customBackUrl);
    } else if (customBackPath) {
      router.push(customBackPath);
    } else {
      router.back();
    }
  };

  const handleHome = () => {
    router.push('/');
  };

  return (
    <div className={`flex items-center justify-between py-4 ${className}`}>
      <motion.button
        onClick={handleBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
        whileHover={{ x: -5 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeftIcon className="w-5 h-5" />
        <span className="font-medium">{customBackLabel || currentPage || title}</span>
      </motion.button>

      {showHome && (
        <motion.button
          onClick={handleHome}
          className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <HomeIcon className="w-5 h-5" />
          <span className="font-medium">Home</span>
        </motion.button>
      )}
    </div>
  );
}