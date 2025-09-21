'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { ReactNode, useEffect } from 'react';
import { useMotionPreferences } from '@/hooks/useMotion';
import { startGlobalLoading, stopGlobalLoading } from '@/contexts/LoadingContext';
import LoadingSpinner from '@/components/LoadingSpinner';

interface PageTransitionProps {
  children: ReactNode;
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  in: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  out: {
    opacity: 0,
    y: -20,
    scale: 1.02,
  },
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.4,
};

const reducedMotionVariants = {
  initial: { opacity: 0 },
  in: { opacity: 1 },
  out: { opacity: 0 },
};

const reducedMotionTransition = {
  duration: 0.1,
};

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const { shouldAnimate } = useMotionPreferences();

  const variants = shouldAnimate ? pageVariants : reducedMotionVariants;
  const transition = shouldAnimate ? pageTransition : reducedMotionTransition;

  // Handle page transition loading
  useEffect(() => {
    startGlobalLoading('page-transition', {
      text: 'Loading page...',
      variant: 'pulse',
      theme: 'purple'
    });

    const timer = setTimeout(() => {
      stopGlobalLoading('page-transition');
    }, 300); // Short delay to show loading during transition

    return () => {
      clearTimeout(timer);
      stopGlobalLoading('page-transition');
    };
  }, [pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial="initial"
        animate="in"
        exit="out"
        variants={variants}
        transition={transition}
        className="min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
