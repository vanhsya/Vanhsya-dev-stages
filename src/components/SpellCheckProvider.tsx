'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AdvancedSpellChecker, SpellCheckOptions } from '@/utils/spellChecker';

interface SpellCheckContextType {
  isEnabled: boolean;
  globalOptions: Partial<SpellCheckOptions>;
  spellChecker: AdvancedSpellChecker;
  toggleSpellCheck: () => void;
  updateGlobalOptions: (options: Partial<SpellCheckOptions>) => void;
  addCustomWords: (words: string[]) => void;
  removeCustomWords: (words: string[]) => void;
  checkText: (text: string) => ReturnType<AdvancedSpellChecker['checkText']>;
}

const SpellCheckContext = createContext<SpellCheckContextType | undefined>(undefined);

interface SpellCheckProviderProps {
  children: ReactNode;
  defaultEnabled?: boolean;
  defaultOptions?: Partial<SpellCheckOptions>;
}

export const SpellCheckProvider: React.FC<SpellCheckProviderProps> = ({
  children,
  defaultEnabled = true,
  defaultOptions = {}
}) => {
  const [isEnabled, setIsEnabled] = useState(defaultEnabled);
  const [globalOptions, setGlobalOptions] = useState<Partial<SpellCheckOptions>>({
    language: 'en',
    includeGrammar: true,
    includeStyle: true,
    customWords: [],
    ignoreUppercase: false,
    ignoreNumbers: true,
    ignoreUrls: true,
    ignoreEmails: true,
    contextLength: 50,
    ...defaultOptions
  });

  const [spellChecker] = useState(() => new AdvancedSpellChecker(globalOptions));

  const toggleSpellCheck = useCallback(() => {
    setIsEnabled(prev => !prev);
  }, []);

  const updateGlobalOptions = useCallback((options: Partial<SpellCheckOptions>) => {
    setGlobalOptions(prev => {
      const newOptions = { ...prev, ...options };
      spellChecker.updateOptions(newOptions);
      return newOptions;
    });
  }, [spellChecker]);

  const addCustomWords = useCallback((words: string[]) => {
    spellChecker.addCustomWords(words);
    setGlobalOptions(prev => ({
      ...prev,
      customWords: [...(prev.customWords || []), ...words]
    }));
  }, [spellChecker]);

  const removeCustomWords = useCallback((words: string[]) => {
    spellChecker.removeCustomWords(words);
    setGlobalOptions(prev => ({
      ...prev,
      customWords: (prev.customWords || []).filter(word => !words.includes(word))
    }));
  }, [spellChecker]);

  const checkText = useCallback((text: string) => {
    if (!isEnabled) return [];
    return spellChecker.checkText(text);
  }, [isEnabled, spellChecker]);

  const contextValue: SpellCheckContextType = {
    isEnabled,
    globalOptions,
    spellChecker,
    toggleSpellCheck,
    updateGlobalOptions,
    addCustomWords,
    removeCustomWords,
    checkText
  };

  return (
    <SpellCheckContext.Provider value={contextValue}>
      {children}
    </SpellCheckContext.Provider>
  );
};

export const useSpellCheckContext = (): SpellCheckContextType => {
  const context = useContext(SpellCheckContext);
  if (!context) {
    throw new Error('useSpellCheckContext must be used within a SpellCheckProvider');
  }
  return context;
};

export default SpellCheckProvider;