'use client';

import { useState, useEffect, useCallback } from 'react';
import { AdvancedSpellChecker } from '@/utils/spellChecker';
import { terminologyValidator, TerminologyValidationResult } from '@/utils/terminologyValidator';
import { logger } from '@/lib/services/logger';

export interface SpellCheckResult {
  isValid: boolean;
  errors: Array<{
    word: string;
    suggestions: string[];
    position: number;
    context: string;
  }>;
  warnings: Array<{
    word: string;
    message: string;
    position: number;
  }>;
  terminologyIssues: Array<{
    word: string;
    preferredTerm: string;
    category: string;
    position: number;
  }>;
}

export interface UseSpellCheckOptions {
  debounceMs?: number;
  autoCheck?: boolean;
  checkOnMount?: boolean;
  enableTerminologyValidation?: boolean;
}

export const useSpellCheck = (
  text: string,
  options: UseSpellCheckOptions = {}
) => {
  const {
    debounceMs = 500,
    autoCheck = true,
    checkOnMount = false,
    enableTerminologyValidation = true
  } = options;

  const [result, setResult] = useState<SpellCheckResult>({
    isValid: true,
    errors: [],
    warnings: [],
    terminologyIssues: []
  });
  const [isChecking, setIsChecking] = useState(false);
  const [lastCheckedText, setLastCheckedText] = useState('');

  const spellChecker = new AdvancedSpellChecker();

  const performSpellCheck = useCallback(async (textToCheck: string) => {
    if (!textToCheck.trim() || textToCheck === lastCheckedText) {
      return;
    }

    setIsChecking(true);
    try {
      const checkResults = spellChecker.checkText(textToCheck);
      
      const errors = checkResults.filter(result => result.severity === 'error');
      const warnings = checkResults.filter(result => result.severity === 'warning');
      
      // Get terminology validation results
      let terminologyResults: TerminologyValidationResult[] = [];
      if (enableTerminologyValidation) {
        terminologyResults = terminologyValidator.validateText(textToCheck);
      }
      
      const spellCheckResult: SpellCheckResult = {
        isValid: errors.length === 0,
        errors: errors.map(error => ({
          word: error.word,
          suggestions: error.suggestions,
          position: error.column,
          context: error.context
        })),
        warnings: warnings.map(warning => ({
          word: warning.word,
          message: `${warning.type}: ${warning.word}`,
          position: warning.column
        })),
        terminologyIssues: terminologyResults.map(issue => ({
          word: issue.word,
          preferredTerm: issue.suggestion,
          category: issue.rule.category,
          position: issue.position
        }))
      };

      setResult(spellCheckResult);
      setLastCheckedText(textToCheck);
    } catch (error) {
      logger.warn('Spell check error', { error: error as Error });
      setResult({
        isValid: false,
        errors: [],
        warnings: [{
          word: '',
          message: 'Spell check service temporarily unavailable',
          position: 0
        }],
        terminologyIssues: []
      });
    } finally {
      setIsChecking(false);
    }
  }, [lastCheckedText, enableTerminologyValidation, spellChecker]);

  // Debounced spell check
  useEffect(() => {
    if (!autoCheck || !text.trim()) return;

    const timeoutId = setTimeout(() => {
      performSpellCheck(text);
    }, debounceMs);

    return () => clearTimeout(timeoutId);
  }, [text, autoCheck, debounceMs, performSpellCheck]);

  // Check on mount if enabled
  useEffect(() => {
    if (checkOnMount && text.trim()) {
      performSpellCheck(text);
    }
  }, [checkOnMount, text, performSpellCheck]);

  const manualCheck = useCallback(() => {
    if (text.trim()) {
      performSpellCheck(text);
    }
  }, [text, performSpellCheck]);

  const clearResults = useCallback(() => {
    setResult({
      isValid: true,
      errors: [],
      warnings: [],
      terminologyIssues: []
    });
    setLastCheckedText('');
  }, []);

  return {
    result,
    isChecking,
    manualCheck,
    clearResults,
    hasErrors: result.errors.length > 0,
    hasWarnings: result.warnings.length > 0,
    hasTerminologyIssues: result.terminologyIssues.length > 0,
    totalIssues: result.errors.length + result.warnings.length + result.terminologyIssues.length
  };
};

export default useSpellCheck;
