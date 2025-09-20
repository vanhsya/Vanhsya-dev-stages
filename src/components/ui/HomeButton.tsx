'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, ChevronLeft } from 'lucide-react';

interface HomeButtonProps {
  variant?: 'home' | 'back';
  size?: 'sm' | 'md' | 'lg';
  position?: 'fixed' | 'static';
  className?: string;
  showText?: boolean;
  customText?: string;
  href?: string;
  onClick?: () => void;
}

export const HomeButton: React.FC<HomeButtonProps> = ({
  variant = 'home',
  size = 'md',
  position = 'static',
  className = '',
  showText = true,
  customText,
  href = '/',
  onClick
}) => {
  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-14 h-14 text-lg'
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  const iconSizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const positionClasses = position === 'fixed' 
    ? 'fixed top-6 left-6 z-50' 
    : 'relative';

  const getIcon = () => {
    switch (variant) {
      case 'back':
        return <ArrowLeft className={iconSizeClasses[size]} />;
      default:
        return <Home className={iconSizeClasses[size]} />;
    }
  };

  const getText = () => {
    if (customText) return customText;
    return variant === 'back' ? 'Back' : 'Home';
  };

  const buttonContent = (
    <motion.div
      className={`
        ${positionClasses}
        ${showText ? 'flex items-center gap-3' : 'flex items-center justify-center'}
        ${showText ? 'px-4 py-3 rounded-xl' : `${sizeClasses[size]} rounded-full`}
        bg-white/95 backdrop-blur-xl
        border border-neutral-200/50
        shadow-lg shadow-black/5
        hover:shadow-xl hover:shadow-black/10
        hover:bg-white
        hover:border-primary-200
        transition-all duration-300
        cursor-pointer
        group
        ${className}
      `}
      whileHover={{ 
        scale: 1.05,
        y: -2
      }}
      whileTap={{ 
        scale: 0.95,
        y: 0
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {/* Icon with gradient background */}
      <div className={`
        ${showText ? 'flex-shrink-0' : ''}
        ${showText ? sizeClasses.sm : 'w-full h-full'}
        flex items-center justify-center
        bg-gradient-to-br from-primary-500 to-primary-600
        text-white rounded-full
        group-hover:from-primary-600 group-hover:to-primary-700
        transition-all duration-300
        shadow-sm
      `}>
        {getIcon()}
      </div>

      {/* Text label */}
      {showText && (
        <span className={`
          ${textSizeClasses[size]}
          font-semibold
          text-neutral-700
          group-hover:text-primary-700
          transition-colors duration-300
        `}>
          {getText()}
        </span>
      )}

      {/* Hover effect overlay */}
      <div className="
        absolute inset-0 
        bg-gradient-to-r from-primary-50/50 to-primary-100/50 
        rounded-xl opacity-0 
        group-hover:opacity-100 
        transition-opacity duration-300
        pointer-events-none
      " />
    </motion.div>
  );

  if (onClick) {
    return (
      <button onClick={onClick} className="inline-block">
        {buttonContent}
      </button>
    );
  }

  return (
    <Link href={href} className="inline-block">
      {buttonContent}
    </Link>
  );
};

// Preset variants for common use cases
export const FixedHomeButton: React.FC<Omit<HomeButtonProps, 'position'>> = (props) => (
  <HomeButton {...props} position="fixed" />
);

export const BackButton: React.FC<Omit<HomeButtonProps, 'variant'>> = (props) => (
  <HomeButton {...props} variant="back" />
);

export const CompactHomeButton: React.FC<Omit<HomeButtonProps, 'showText' | 'size'>> = (props) => (
  <HomeButton {...props} showText={false} size="md" />
);

export default HomeButton;