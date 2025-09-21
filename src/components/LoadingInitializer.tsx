'use client';

import { useEffect } from 'react';
import { useLoading, setGlobalLoadingFunctions } from '@/contexts/LoadingContext';

const LoadingInitializer = () => {
  const loadingFunctions = useLoading();

  useEffect(() => {
    setGlobalLoadingFunctions(loadingFunctions);
  }, [loadingFunctions]);

  return null;
};

export default LoadingInitializer;