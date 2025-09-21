'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Loader2, Sparkles, Zap } from 'lucide-react';

export interface LoadingSpinnerProps {
  /** Size of the spinner */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Variant of the spinner */
  variant?: 'default' | 'dots' | 'pulse' | 'orbit' | 'quantum' | 'minimal';
  /** Loading text to display */
  text?: string;
  /** Whether to show as overlay */
  overlay?: boolean;
  /** Whether to show as full page loader */
  fullPage?: boolean;
  /** Custom className */
  className?: string;
  /** Color theme */
  theme?: 'blue' | 'purple' | 'gradient' | 'white';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  variant = 'default',
  text,
  overlay = false,
  fullPage = false,
  className = '',
  theme = 'blue'
}) => {
  // Size configurations
  const sizeConfig = {
    sm: { spinner: 'w-4 h-4', text: 'text-xs', container: 'gap-2' },
    md: { spinner: 'w-6 h-6', text: 'text-sm', container: 'gap-3' },
    lg: { spinner: 'w-8 h-8', text: 'text-base', container: 'gap-4' },
    xl: { spinner: 'w-12 h-12', text: 'text-lg', container: 'gap-5' }
  };

  // Theme configurations
  const themeConfig = {
    blue: {
      spinner: 'text-blue-500',
      text: 'text-blue-600',
      bg: 'bg-blue-50',
      gradient: 'from-blue-500 to-cyan-500'
    },
    purple: {
      spinner: 'text-purple-500',
      text: 'text-purple-600',
      bg: 'bg-purple-50',
      gradient: 'from-purple-500 to-pink-500'
    },
    gradient: {
      spinner: 'text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500',
      text: 'text-gray-600',
      bg: 'bg-gradient-to-br from-blue-50 to-purple-50',
      gradient: 'from-blue-500 via-purple-500 to-pink-500'
    },
    white: {
      spinner: 'text-white',
      text: 'text-white',
      bg: 'bg-black/20',
      gradient: 'from-white to-gray-200'
    }
  };

  const config = sizeConfig[size];
  const colors = themeConfig[theme];

  // Spinner variants
  const renderSpinner = () => {
    switch (variant) {
      case 'dots':
        return (
          <div className={`flex space-x-1 ${config.container}`}>
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className={`w-2 h-2 rounded-full ${colors.spinner.includes('gradient') ? 'bg-gradient-to-r ' + colors.gradient : 'bg-current'}`}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: index * 0.2,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        );

      case 'pulse':
        return (
          <motion.div
            className={`${config.spinner} rounded-full ${colors.spinner.includes('gradient') ? 'bg-gradient-to-r ' + colors.gradient : 'bg-current'}`}
            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        );

      case 'orbit':
        return (
          <div className={`relative ${config.spinner}`}>
            <motion.div
              className={`absolute inset-0 rounded-full border-2 ${colors.spinner.includes('text-white') ? 'border-white/30' : 'border-current/30'}`}
            />
            <motion.div
              className={`absolute inset-0 rounded-full border-2 border-transparent ${colors.spinner.includes('text-white') ? 'border-t-white' : 'border-t-current'}`}
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className={`absolute top-0 left-1/2 w-1 h-1 -ml-0.5 -mt-0.5 rounded-full ${colors.spinner.includes('gradient') ? 'bg-gradient-to-r ' + colors.gradient : 'bg-current'}`}
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: '50% 200%' }}
            />
          </div>
        );

      case 'quantum':
        return (
          <div className={`relative ${config.spinner}`}>
            <motion.div
              className={`absolute inset-0 rounded-full ${colors.spinner.includes('gradient') ? 'bg-gradient-to-r ' + colors.gradient : 'bg-current'} opacity-20`}
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className={`absolute inset-2 rounded-full ${colors.spinner.includes('gradient') ? 'bg-gradient-to-r ' + colors.gradient : 'bg-current'} opacity-40`}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            />
            <motion.div
              className={`absolute inset-4 rounded-full ${colors.spinner.includes('gradient') ? 'bg-gradient-to-r ' + colors.gradient : 'bg-current'}`}
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <Sparkles className={`absolute inset-0 m-auto w-3 h-3 ${colors.spinner}`} />
          </div>
        );

      case 'minimal':
        return (
          <motion.div
            className={`${config.spinner} border-2 border-current border-t-transparent rounded-full ${colors.spinner}`}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        );

      default:
        return (
          <Loader2 
            className={`${config.spinner} ${colors.spinner} animate-spin`}
          />
        );
    }
  };

  const content = (
    <div className={`flex flex-col items-center justify-center ${config.container} ${className}`}>
      {renderSpinner()}
      {text && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={`${config.text} ${colors.text} font-medium text-center`}
        >
          {text}
        </motion.p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`fixed inset-0 z-50 flex items-center justify-center ${
          theme === 'white' 
            ? 'bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900' 
            : 'bg-white'
        }`}
      >
        {/* Background Effects for Full Page */}
        {theme !== 'white' && (
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute w-1 h-1 rounded-full ${colors.spinner.includes('gradient') ? 'bg-gradient-to-r ' + colors.gradient : 'bg-current'} opacity-30`}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0.3, 0.8, 0.3],
                  scale: [1, 1.5, 1],
                  y: [-10, 10, -10]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        )}
        <div className="relative z-10">
          {content}
        </div>
      </motion.div>
    );
  }

  if (overlay) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`absolute inset-0 z-10 flex items-center justify-center ${colors.bg} backdrop-blur-sm`}
      >
        {content}
      </motion.div>
    );
  }

  return content;
};

export default LoadingSpinner;