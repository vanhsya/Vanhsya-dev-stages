'use client';

/**
 * Terminology Validator for VANHSYA Immigration Platform
 * Ensures consistent use of immigration and business terminology
 */

export interface TerminologyRule {
  incorrect: string[];
  correct: string;
  category: 'immigration' | 'business' | 'technical' | 'legal';
  severity: 'error' | 'warning' | 'suggestion';
  explanation?: string;
}

export interface TerminologyValidationResult {
  word: string;
  position: number;
  rule: TerminologyRule;
  suggestion: string;
  context?: string;
}

// Comprehensive terminology rules for immigration and business contexts
export const terminologyRules: TerminologyRule[] = [
  // Immigration terminology
  {
    incorrect: ['visa application', 'visa app', 'visa request'],
    correct: 'visa application',
    category: 'immigration',
    severity: 'warning',
    explanation: 'Use the complete term "visa application" for clarity'
  },
  {
    incorrect: ['PR', 'permanent residence', 'perm residence'],
    correct: 'Permanent Residency',
    category: 'immigration',
    severity: 'suggestion',
    explanation: 'Use the full term "Permanent Residency" for professional communication'
  },
  {
    incorrect: ['express entry', 'Express Entry'],
    correct: 'Express Entry',
    category: 'immigration',
    severity: 'error',
    explanation: 'Express Entry is a proper noun and should be capitalized'
  },
  {
    incorrect: ['IELTS test', 'ielts', 'Ielts'],
    correct: 'IELTS',
    category: 'immigration',
    severity: 'error',
    explanation: 'IELTS is an acronym and should be in all caps'
  },
  {
    incorrect: ['CRS score', 'crs score', 'Crs Score'],
    correct: 'CRS Score',
    category: 'immigration',
    severity: 'error',
    explanation: 'CRS (Comprehensive Ranking System) should be capitalized'
  },
  {
    incorrect: ['NOC code', 'noc code', 'Noc Code'],
    correct: 'NOC Code',
    category: 'immigration',
    severity: 'error',
    explanation: 'NOC (National Occupational Classification) should be capitalized'
  },
  {
    incorrect: ['LMIA', 'lmia', 'Lmia'],
    correct: 'LMIA',
    category: 'immigration',
    severity: 'error',
    explanation: 'LMIA (Labour Market Impact Assessment) is an acronym'
  },
  {
    incorrect: ['PNP', 'pnp', 'Pnp'],
    correct: 'PNP',
    category: 'immigration',
    severity: 'error',
    explanation: 'PNP (Provincial Nominee Program) is an acronym'
  },

  // Business terminology
  {
    incorrect: ['AI consultation', 'ai consultation', 'Ai Consultation'],
    correct: 'AI Consultation',
    category: 'business',
    severity: 'warning',
    explanation: 'AI should be capitalized as it is an acronym'
  },
  {
    incorrect: ['vanhsya', 'Vanhsya', 'VANHSYA'],
    correct: 'VanHsya',
    category: 'business',
    severity: 'error',
    explanation: 'VanHsya is the official brand name with specific capitalization'
  },
  {
    incorrect: ['consultation booking', 'Consultation Booking'],
    correct: 'consultation booking',
    category: 'business',
    severity: 'suggestion',
    explanation: 'Use lowercase for general terms unless it is a title'
  },

  // Technical terminology
  {
    incorrect: ['API', 'api', 'Api'],
    correct: 'API',
    category: 'technical',
    severity: 'error',
    explanation: 'API (Application Programming Interface) is an acronym'
  },
  {
    incorrect: ['UI/UX', 'ui/ux', 'Ui/Ux'],
    correct: 'UI/UX',
    category: 'technical',
    severity: 'error',
    explanation: 'UI/UX should be capitalized as they are acronyms'
  },

  // Legal terminology
  {
    incorrect: ['terms of service', 'Terms Of Service'],
    correct: 'Terms of Service',
    category: 'legal',
    severity: 'warning',
    explanation: 'Use proper title case for legal documents'
  },
  {
    incorrect: ['privacy policy', 'Privacy Policy'],
    correct: 'Privacy Policy',
    category: 'legal',
    severity: 'warning',
    explanation: 'Use proper title case for legal documents'
  }
];

export class TerminologyValidator {
  private rules: TerminologyRule[];

  constructor(customRules: TerminologyRule[] = []) {
    this.rules = [...terminologyRules, ...customRules];
  }

  /**
   * Validate text for terminology consistency
   */
  validateText(text: string): TerminologyValidationResult[] {
    const results: TerminologyValidationResult[] = [];
    const words = this.tokenizeText(text);

    for (const rule of this.rules) {
      for (const incorrectTerm of rule.incorrect) {
        const regex = new RegExp(`\\b${this.escapeRegex(incorrectTerm)}\\b`, 'gi');
        let match;

        while ((match = regex.exec(text)) !== null) {
          results.push({
            word: match[0],
            position: match.index,
            rule,
            suggestion: rule.correct,
            context: this.getContext(text, match.index, match[0].length)
          });
        }
      }
    }

    return results.sort((a, b) => a.position - b.position);
  }

  /**
   * Get suggestions for a specific word
   */
  getSuggestions(word: string): string[] {
    const suggestions: string[] = [];
    
    for (const rule of this.rules) {
      if (rule.incorrect.some(incorrect => 
        incorrect.toLowerCase() === word.toLowerCase()
      )) {
        suggestions.push(rule.correct);
      }
    }

    return [...new Set(suggestions)]; // Remove duplicates
  }

  /**
   * Check if a word has terminology issues
   */
  hasTerminologyIssue(word: string): boolean {
    return this.rules.some(rule =>
      rule.incorrect.some(incorrect =>
        incorrect.toLowerCase() === word.toLowerCase()
      )
    );
  }

  /**
   * Get terminology rule for a specific word
   */
  getRule(word: string): TerminologyRule | null {
    return this.rules.find(rule =>
      rule.incorrect.some(incorrect =>
        incorrect.toLowerCase() === word.toLowerCase()
      )
    ) || null;
  }

  /**
   * Add custom terminology rules
   */
  addRules(newRules: TerminologyRule[]): void {
    this.rules.push(...newRules);
  }

  /**
   * Get all rules by category
   */
  getRulesByCategory(category: TerminologyRule['category']): TerminologyRule[] {
    return this.rules.filter(rule => rule.category === category);
  }

  /**
   * Get validation statistics
   */
  getValidationStats(text: string): {
    totalIssues: number;
    errorCount: number;
    warningCount: number;
    suggestionCount: number;
    categoryCounts: Record<string, number>;
  } {
    const results = this.validateText(text);
    
    const stats = {
      totalIssues: results.length,
      errorCount: 0,
      warningCount: 0,
      suggestionCount: 0,
      categoryCounts: {} as Record<string, number>
    };

    results.forEach(result => {
      switch (result.rule.severity) {
        case 'error':
          stats.errorCount++;
          break;
        case 'warning':
          stats.warningCount++;
          break;
        case 'suggestion':
          stats.suggestionCount++;
          break;
      }

      const category = result.rule.category;
      stats.categoryCounts[category] = (stats.categoryCounts[category] || 0) + 1;
    });

    return stats;
  }

  private tokenizeText(text: string): string[] {
    return text.match(/\b\w+\b/g) || [];
  }

  private escapeRegex(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  private getContext(text: string, position: number, length: number): string {
    const start = Math.max(0, position - 20);
    const end = Math.min(text.length, position + length + 20);
    return text.substring(start, end);
  }
}

// Export singleton instance
export const terminologyValidator = new TerminologyValidator();

// Export utility functions
export const validateTerminology = (text: string) => terminologyValidator.validateText(text);
export const getTerminologySuggestions = (word: string) => terminologyValidator.getSuggestions(word);
export const hasTerminologyIssue = (word: string) => terminologyValidator.hasTerminologyIssue(word);