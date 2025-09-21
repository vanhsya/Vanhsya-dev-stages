'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useSpellCheck, SpellCheckResult } from '@/hooks/useSpellCheck';
import { AlertCircle, CheckCircle, AlertTriangle, BookOpen } from 'lucide-react';
import { spellChecker } from '../utils/spellChecker';
import { SpellCheckProvider } from './SpellCheckProvider';
import { terminologyValidator, TerminologyValidationResult } from '../utils/terminologyValidator';

interface SpellCheckInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
  showIndicators?: boolean;
  showSuggestions?: boolean;
  autoCheck?: boolean;
  debounceMs?: number;
  onSpellCheckResult?: (result: SpellCheckResult) => void;
}

export const SpellCheckInput: React.FC<SpellCheckInputProps> = ({
  value,
  onChange,
  placeholder = '',
  className = '',
  multiline = false,
  rows = 3,
  disabled = false,
  showIndicators = true,
  showSuggestions = true,
  autoCheck = true,
  debounceMs = 500,
  onSpellCheckResult
}) => {
  const [showSuggestionPanel, setShowSuggestionPanel] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState<{
    word: string;
    suggestions: string[];
    position: number;
  } | null>(null);
  
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const suggestionPanelRef = useRef<HTMLDivElement>(null);

  const {
    result,
    isChecking,
    hasErrors,
    hasWarnings,
    hasTerminologyIssues,
    totalIssues
  } = useSpellCheck(value, {
    autoCheck,
    debounceMs,
    enableTerminologyValidation: true
  });

  useEffect(() => {
    if (onSpellCheckResult) {
      onSpellCheckResult(result);
    }
  }, [result, onSpellCheckResult]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const handleWordClick = (word: string, position: number) => {
    const errorItem = result.errors.find(error => 
      error.word === word && error.position === position
    );
    
    if (errorItem && errorItem.suggestions.length > 0) {
      setSelectedSuggestion({
        word,
        suggestions: errorItem.suggestions,
        position
      });
      setShowSuggestionPanel(true);
    }
  };

  const applySuggestion = (suggestion: string) => {
    if (!selectedSuggestion) return;

    const { word, position } = selectedSuggestion;
    const newValue = value.substring(0, position) + 
                    suggestion + 
                    value.substring(position + word.length);
    
    onChange(newValue);
    setShowSuggestionPanel(false);
    setSelectedSuggestion(null);
  };

  const getInputClassName = () => {
    let baseClass = `w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition-colors ${className}`;
    
    if (disabled) {
      baseClass += ' bg-gray-100 cursor-not-allowed';
    } else if (hasErrors) {
      baseClass += ' border-red-300 focus:ring-red-500 focus:border-red-500';
    } else if (hasWarnings || hasTerminologyIssues) {
      baseClass += ' border-yellow-300 focus:ring-yellow-500 focus:border-yellow-500';
    } else if (value && !isChecking) {
      baseClass += ' border-green-300 focus:ring-green-500 focus:border-green-500';
    } else {
      baseClass += ' border-gray-300 focus:ring-blue-500 focus:border-blue-500';
    }
    
    return baseClass;
  };

  const renderIndicators = () => {
    if (!showIndicators || !value) return null;

    return (
      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
        {isChecking && (
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
        )}
        
        {!isChecking && hasErrors && (
          <div title={`${result.errors.length} spelling errors`}>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </div>
        )}
        
        {!isChecking && !hasErrors && (hasWarnings || hasTerminologyIssues) && (
          <div title={`${totalIssues} warnings`}>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </div>
        )}
        
        {!isChecking && !hasErrors && !hasWarnings && !hasTerminologyIssues && value && (
          <div title="No issues found">
            <CheckCircle className="h-4 w-4 text-green-500" />
          </div>
        )}
      </div>
    );
  };

  const renderSuggestionPanel = () => {
    if (!showSuggestionPanel || !selectedSuggestion) return null;

    return (
      <div
        ref={suggestionPanelRef}
        className="absolute z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-w-xs"
      >
        <div className="p-3">
          <div className="text-sm font-medium text-gray-900 mb-2">
            Suggestions for "{selectedSuggestion.word}":
          </div>
          <div className="space-y-1">
            {selectedSuggestion.suggestions.slice(0, 5).map((suggestion, index) => (
              <button
                key={index}
                onClick={() => applySuggestion(suggestion)}
                className="block w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-900 rounded"
              >
                {suggestion}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowSuggestionPanel(false)}
            className="mt-2 text-xs text-gray-500 hover:text-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    );
  };

  const renderIssuesSummary = () => {
    if (!showIndicators || totalIssues === 0) return null;

    return (
      <div className="mt-1 text-xs text-gray-600">
        {result.errors.length > 0 && (
          <span className="text-red-600">
            {result.errors.length} spelling error{result.errors.length !== 1 ? 's' : ''}
          </span>
        )}
        {result.warnings.length > 0 && (
          <span className={`${result.errors.length > 0 ? 'ml-2' : ''} text-yellow-600`}>
            {result.warnings.length} warning{result.warnings.length !== 1 ? 's' : ''}
          </span>
        )}
        {result.terminologyIssues.length > 0 && (
          <span className={`${(result.errors.length > 0 || result.warnings.length > 0) ? 'ml-2' : ''} text-blue-600`}>
            {result.terminologyIssues.length} terminology issue{result.terminologyIssues.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="relative">
      {multiline ? (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          className={getInputClassName()}
          rows={rows}
          disabled={disabled}
        />
      ) : (
        <input
          ref={inputRef as React.RefObject<HTMLInputElement>}
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          className={getInputClassName()}
          disabled={disabled}
        />
      )}
      
      {renderIndicators()}
      {renderSuggestionPanel()}
      {renderIssuesSummary()}
    </div>
  );
};

export default SpellCheckInput;