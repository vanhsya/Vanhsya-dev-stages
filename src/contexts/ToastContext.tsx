'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { logger } from '@/lib/services/logger';
import Toast, { ToastType } from '@/components/Toast';
import ToastInitializer from '@/components/ToastInitializer';

interface ToastContextType {
  showToast: (message: string, type: 'success' | 'error' | 'warning' | 'info', duration?: number) => void;
  removeToast: (id: string) => void;
  toasts: ToastType[];
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    return {
      showToast: (message: string) => logger.warn('ToastProvider missing', 'toast', { metadata: { message } }),
      removeToast: () => {},
      toasts: [] as ToastType[],
    };
  }
  return context;
};

interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastType[]>([]);

  const showToast = useCallback((
    message: string, 
    type: 'success' | 'error' | 'warning' | 'info', 
    duration?: number
  ) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast: ToastType = {
      id,
      message,
      type,
      duration: duration || 4000
    };

    setToasts(prev => [...prev, newToast]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const value = {
    showToast,
    removeToast,
    toasts
  };

  return (
    <ToastContext.Provider value={value}>
      <ToastInitializer />
      {children}
      
      {/* Toast Container */}
      <div className="fixed top-4 right-4 z-[9999] space-y-2 pointer-events-none">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <Toast toast={toast} onRemove={removeToast} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

// Global toast function for use outside of React components
let globalShowToast: ((message: string, type: 'success' | 'error' | 'warning' | 'info', duration?: number) => void) | null = null;

export const setGlobalToastFunction = (showToastFn: (message: string, type: 'success' | 'error' | 'warning' | 'info', duration?: number) => void) => {
  globalShowToast = showToastFn;
};

export const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info', duration?: number) => {
  if (globalShowToast) {
    globalShowToast(message, type, duration);
  } else {
    logger.warn('Toast system not initialized', 'toast');
  }
};
