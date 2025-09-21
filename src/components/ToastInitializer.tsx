'use client';

import { useEffect } from 'react';
import { useToast, setGlobalToastFunction } from '@/contexts/ToastContext';

const ToastInitializer: React.FC = () => {
  const { showToast } = useToast();

  useEffect(() => {
    setGlobalToastFunction(showToast);
  }, [showToast]);

  return null;
};

export default ToastInitializer;