'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import LoadingSpinner, { LoadingSpinnerProps } from '@/components/LoadingSpinner';

interface LoadingState {
  id: string;
  text?: string;
  variant?: LoadingSpinnerProps['variant'];
  theme?: LoadingSpinnerProps['theme'];
  fullPage?: boolean;
}

interface LoadingContextType {
  isLoading: boolean;
  loadingStates: LoadingState[];
  startLoading: (id: string, options?: Omit<LoadingState, 'id'>) => void;
  stopLoading: (id: string) => void;
  stopAllLoading: () => void;
  setGlobalLoading: (loading: boolean, options?: Omit<LoadingState, 'id'>) => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    return {
      isLoading: false,
      loadingStates: [] as any[],
      startLoading: () => {},
      stopLoading: () => {},
      stopAllLoading: () => {},
      setGlobalLoading: () => {},
    } as LoadingContextType;
  }
  return context;
};

interface LoadingProviderProps {
  children: ReactNode;
}

export const LoadingProvider: React.FC<LoadingProviderProps> = ({ children }) => {
  const [loadingStates, setLoadingStates] = useState<LoadingState[]>([]);

  const startLoading = useCallback((id: string, options?: Omit<LoadingState, 'id'>) => {
    setLoadingStates(prev => {
      // Remove existing loading state with same id
      const filtered = prev.filter(state => state.id !== id);
      // Add new loading state
      return [...filtered, { id, ...options }];
    });
  }, []);

  const stopLoading = useCallback((id: string) => {
    setLoadingStates(prev => prev.filter(state => state.id !== id));
  }, []);

  const stopAllLoading = useCallback(() => {
    setLoadingStates([]);
  }, []);

  const setGlobalLoading = useCallback((loading: boolean, options?: Omit<LoadingState, 'id'>) => {
    const globalId = 'global-loading';
    if (loading) {
      startLoading(globalId, { fullPage: true, ...options });
    } else {
      stopLoading(globalId);
    }
  }, [startLoading, stopLoading]);

  const isLoading = loadingStates.length > 0;

  const value = {
    isLoading,
    loadingStates,
    startLoading,
    stopLoading,
    stopAllLoading,
    setGlobalLoading
  };

  // Find the most prominent loading state (fullPage takes priority)
  const primaryLoadingState = loadingStates.find(state => state.fullPage) || loadingStates[0];

  return (
    <LoadingContext.Provider value={value}>
      {children}
      {/* Render full page loading spinner if any exists */}
      {primaryLoadingState?.fullPage && (
        <LoadingSpinner
          fullPage
          text={primaryLoadingState.text}
          variant={primaryLoadingState.variant}
          theme={primaryLoadingState.theme}
        />
      )}
    </LoadingContext.Provider>
  );
};

// Global loading functions for use outside of React components
let globalLoadingFunctions: LoadingContextType | null = null;

export const setGlobalLoadingFunctions = (functions: LoadingContextType) => {
  globalLoadingFunctions = functions;
};

export const startGlobalLoading = (id: string, options?: Omit<LoadingState, 'id'>) => {
  if (globalLoadingFunctions) {
    globalLoadingFunctions.startLoading(id, options);
  }
};

export const stopGlobalLoading = (id: string) => {
  if (globalLoadingFunctions) {
    globalLoadingFunctions.stopLoading(id);
  }
};

export const setPageLoading = (loading: boolean, options?: Omit<LoadingState, 'id'>) => {
  if (globalLoadingFunctions) {
    globalLoadingFunctions.setGlobalLoading(loading, options);
  }
};

// Hook for component-level loading states
export const useComponentLoading = (componentId: string) => {
  const { startLoading, stopLoading, loadingStates } = useLoading();
  
  const isComponentLoading = loadingStates.some(state => state.id === componentId);
  
  const setLoading = useCallback((loading: boolean, options?: Omit<LoadingState, 'id'>) => {
    if (loading) {
      startLoading(componentId, options);
    } else {
      stopLoading(componentId);
    }
  }, [componentId, startLoading, stopLoading]);

  return {
    isLoading: isComponentLoading,
    setLoading
  };
};