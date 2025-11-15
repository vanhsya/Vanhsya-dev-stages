// Custom dictionary for domain-specific terms
const customDictionary = new Set([
  // Immigration and visa terms
  'IELTS', 'CELPIP', 'TEF', 'TCF', 'PTE', 'TOEFL', 'CLB', 'NCLC',
  'CRS', 'NOC', 'LMIA', 'PNP', 'CEC', 'FSW', 'CTC', 'FSWP',
  'IRCC', 'CBSA', 'ESDC', 'HRSDC', 'RCIC', 'ICCRC',
  'Schengen', 'biometrics', 'eTA', 'TRV', 'PR', 'EE',
  'PGWP', 'SOWP', 'BOWP', 'IMP', 'WP', 'SP',
  'SINP', 'OINP', 'BCPNP', 'AINP', 'MPNP', 'NBPNP',
  'NSNP', 'PEIPNP', 'NLPNP', 'YNPNP', 'NTNP',
  'FHOG', 'FHSA', 'RRSP', 'TFSA', 'GIC', 'SIN',
  'eligibility', 'inadmissibility', 'admissibility',
  'sponsorship', 'undertaking', 'cohabitation',
  'conjugal', 'dependent', 'accompanying', 'non-accompanying',
  
  // Countries and regions
  'Canada', 'Australia', 'Zealand', 'UK', 'USA', 'Germany', 'France',
  'Ontario', 'Quebec', 'Alberta', 'Manitoba', 'Saskatchewan',
  'Nova Scotia', 'Brunswick', 'Newfoundland', 'Labrador',
  'Yukon', 'Nunavut', 'Territories', 'NWT', 'PEI',
  'Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Edmonton',
  'Ottawa', 'Winnipeg', 'Halifax', 'Victoria', 'Regina',
  'Saskatoon', 'Charlottetown', 'Fredericton', 'Whitehorse',
  'Yellowknife', 'Iqaluit',
  
  // Languages
  'English', 'French', 'Spanish', 'German', 'Mandarin', 'Hindi',
  'Arabic', 'Portuguese', 'Russian', 'Japanese', 'Korean',
  'Punjabi', 'Tagalog', 'Italian', 'Urdu', 'Cantonese',
  'Vietnamese', 'Persian', 'Tamil', 'Polish', 'Dutch',
  
  // Technology terms
  'AI', 'API', 'SDK', 'JSON', 'XML', 'HTTP', 'HTTPS',
  'OAuth', 'JWT', 'REST', 'GraphQL', 'WebSocket',
  'TypeScript', 'JavaScript', 'React', 'NextJS', 'NodeJS',
  'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes',
  'AWS', 'Azure', 'GCP', 'Vercel', 'Netlify', 'Heroku',
  'GitHub', 'GitLab', 'Bitbucket', 'npm', 'yarn', 'pnpm',
  'Webpack', 'Vite', 'Rollup', 'Babel', 'ESLint', 'Prettier',
  'Tailwind', 'Bootstrap', 'Sass', 'SCSS', 'CSS', 'HTML',
  'SEO', 'PWA', 'SPA', 'SSR', 'SSG', 'CSR', 'ISR',
  
  // Cryptocurrency terms
  'YNO', 'blockchain', 'cryptocurrency', 'DeFi', 'NFT',
  'staking', 'mining', 'wallet', 'dApp', 'smart contract',
  'tokenomics', 'liquidity', 'yield farming', 'APY', 'TVL',
  'Bitcoin', 'Ethereum', 'Solana', 'Polygon', 'Binance',
  'Coinbase', 'MetaMask', 'WalletConnect', 'Web3', 'DAO',
  
  // Business terms
  'SaaS', 'B2B', 'B2C', 'ROI', 'KPI', 'CRM', 'ERP',
  'SEO', 'SEM', 'CTR', 'CPC', 'CPM', 'ROAS', 'CAC', 'LTV',
  'MVP', 'POC', 'GTM', 'TAM', 'SAM', 'SOM', 'ARR', 'MRR',
  'churn', 'retention', 'acquisition', 'conversion',
  'onboarding', 'upselling', 'cross-selling', 'freemium',
  
  // Education terms
  'PhD', 'MSc', 'BSc', 'MBA', 'GPA', 'CGPA', 'WES', 'ICAS',
  'transcript', 'credential', 'accreditation', 'attestation',
  'diploma', 'certificate', 'degree', 'bachelor', 'master',
  'doctorate', 'postgraduate', 'undergraduate', 'alumni',
  
  // VANHSYA specific terms
  'VANHSYA', 'Vanhsya', 'vanhsya', 'VanHologram',
  'ScamShield', 'EligibilityBot', 'DocumentWizard',
  'MigrationAssistant', 'ChecklistAssistant',
  
  // Common abbreviations and acronyms
  'etc', 'vs', 'ie', 'eg', 'FAQ', 'CEO', 'CTO', 'CFO',
  'HR', 'IT', 'PR', 'QA', 'UI', 'UX', 'DevOps', 'MLOps',
  'CI', 'CD', 'QR', 'PDF', 'CSV', 'XML', 'YAML', 'TOML',
  'URL', 'URI', 'UUID', 'GUID', 'ISO', 'UTC', 'GMT',
  'GDPR', 'CCPA', 'PIPEDA', 'FOIPPA', 'PHIPA'
]);

// Language-specific dictionaries
const languageDictionaries = {
  en: new Set([
    'colour', 'honour', 'favour', 'behaviour', 'neighbour',
    'centre', 'theatre', 'metre', 'litre', 'fibre',
    'realise', 'organise', 'analyse', 'recognise'
  ]),
  fr: new Set([
    'français', 'québécois', 'montréal', 'toronto', 'vancouver',
    'université', 'collège', 'diplôme', 'certificat'
  ])
};

// Technical terms that might be flagged incorrectly
const technicalTerms = new Set([
  'async', 'await', 'const', 'let', 'var', 'function',
  'interface', 'type', 'enum', 'class', 'extends',
  'implements', 'import', 'export', 'default',
  'useState', 'useEffect', 'useCallback', 'useMemo',
  'onClick', 'onChange', 'onSubmit', 'onLoad',
  'className', 'href', 'src', 'alt', 'title',
  'px', 'py', 'mx', 'my', 'bg', 'text', 'font',
  'flex', 'grid', 'col', 'row', 'gap', 'space'
]);

// Proper nouns that should be capitalized
const properNouns = new Set([
  'Vanhsya', 'YNO', 'Canada', 'Australia', 'Germany',
  'Toronto', 'Vancouver', 'Montreal', 'Sydney', 'Melbourne',
  'Google', 'Microsoft', 'Apple', 'Amazon', 'Meta',
  'React', 'TypeScript', 'JavaScript', 'Node.js', 'Next.js'
]);

export interface SpellCheckResult {
  word: string;
  line: number;
  column: number;
  suggestions: string[];
  context: string;
  severity: 'error' | 'warning' | 'info';
  type: 'spelling' | 'grammar' | 'style' | 'capitalization';
}

export interface SpellCheckOptions {
  language: 'en' | 'fr' | 'auto';
  includeGrammar: boolean;
  includeStyle: boolean;
  customWords: string[];
  ignoreUppercase: boolean;
  ignoreNumbers: boolean;
  ignoreUrls: boolean;
  ignoreEmails: boolean;
  contextLength: number;
}

export class AdvancedSpellChecker {
  private options: SpellCheckOptions;
  private customWords: Set<string>;
  private commonWords: Set<string>;

  constructor(options: Partial<SpellCheckOptions> = {}) {
    this.options = {
      language: 'en',
      includeGrammar: true,
      includeStyle: true,
      customWords: [],
      ignoreUppercase: true,
      ignoreNumbers: true,
      ignoreUrls: true,
      ignoreEmails: true,
      contextLength: 50,
      ...options
    };

    this.customWords = new Set([
      ...customDictionary,
      ...technicalTerms,
      ...properNouns,
      ...this.options.customWords
    ]);

    // Add language-specific words
    if (this.options.language !== 'auto') {
      const langDict = languageDictionaries[this.options.language];
      if (langDict) {
        langDict.forEach(word => this.customWords.add(word));
      }
    }

    // Initialize common English words dictionary
    this.commonWords = new Set([
      'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have',
      'i', 'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you',
      'do', 'at', 'this', 'but', 'his', 'by', 'from', 'they',
      'we', 'say', 'her', 'she', 'or', 'an', 'will', 'my',
      'one', 'all', 'would', 'there', 'their', 'what', 'so',
      'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go',
      'me', 'when', 'make', 'can', 'like', 'time', 'no', 'just',
      'him', 'know', 'take', 'people', 'into', 'year', 'your',
      'good', 'some', 'could', 'them', 'see', 'other', 'than',
      'then', 'now', 'look', 'only', 'come', 'its', 'over',
      'think', 'also', 'back', 'after', 'use', 'two', 'how',
      'our', 'work', 'first', 'well', 'way', 'even', 'new',
      'want', 'because', 'any', 'these', 'give', 'day', 'most',
      'us', 'said', 'each', 'which', 'do', 'how', 'their', 'if',
      'will', 'up', 'other', 'about', 'out', 'many', 'then',
      'them', 'these', 'so', 'some', 'her', 'would', 'make',
      'like', 'into', 'him', 'has', 'two', 'more', 'very',
      'what', 'know', 'just', 'first', 'get', 'over', 'think',
      'also', 'your', 'work', 'life', 'only', 'can', 'still',
      'should', 'after', 'being', 'now', 'made', 'before',
      'here', 'through', 'when', 'where', 'much', 'go', 'well',
      'were', 'been', 'have', 'had', 'did', 'was', 'are', 'is'
    ]);
  }

  checkText(text: string): SpellCheckResult[] {
    const results: SpellCheckResult[] = [];
    const lines = text.split('\n');

    lines.forEach((line, lineIndex) => {
      const words = this.extractWords(line);
      
      words.forEach(({ word, column }) => {
        if (this.shouldIgnoreWord(word)) {
          return;
        }

        const issues = this.checkWord(word, line, lineIndex + 1, column);
        results.push(...issues);
      });
    });

    return results;
  }

  async checkFile(filePath: string): Promise<SpellCheckResult[]> {
    try {
      // In a browser environment, this would need to be adapted
      // For now, return empty array as this is mainly for demonstration
      return [];
    } catch (error) {
      // Keep console for local tooling; standardize format
      const ts = new Date().toISOString();
      // eslint-disable-next-line no-console
      console.error(`[${ts}] [ERROR] Error checking file ${filePath}:`, error);
      return [];
    }
  }

  private extractWords(line: string): Array<{ word: string; column: number }> {
    const words: Array<{ word: string; column: number }> = [];
    const wordRegex = /\b[a-zA-Z]+(?:'[a-zA-Z]+)?\b/g;
    let match;

    while ((match = wordRegex.exec(line)) !== null) {
      words.push({
        word: match[0],
        column: match.index
      });
    }

    return words;
  }

  private shouldIgnoreWord(word: string): boolean {
    // Ignore if in custom dictionary
    if (this.customWords.has(word) || this.customWords.has(word.toLowerCase())) {
      return true;
    }

    // Ignore uppercase words if option is set
    if (this.options.ignoreUppercase && word === word.toUpperCase() && word.length > 1) {
      return true;
    }

    // Ignore numbers
    if (this.options.ignoreNumbers && /^\d+$/.test(word)) {
      return true;
    }

    // Ignore very short words
    if (word.length < 2) {
      return true;
    }

    // Ignore words with numbers
    if (/\d/.test(word)) {
      return true;
    }

    // Ignore camelCase technical terms
    if (/^[a-z]+[A-Z][a-zA-Z]*$/.test(word)) {
      return true;
    }

    return false;
  }

  private checkWord(word: string, line: string, lineNumber: number, column: number): SpellCheckResult[] {
    const results: SpellCheckResult[] = [];
    const context = this.getContext(line, column, word.length);

    // Check spelling
    if (!this.isWordCorrect(word)) {
      const suggestions = this.getSuggestions(word);
      
      results.push({
        word,
        line: lineNumber,
        column,
        suggestions,
        context,
        severity: 'error',
        type: 'spelling'
      });
    }

    // Check capitalization for proper nouns
    if (this.shouldBeCapitalized(word) && word[0] !== word[0].toUpperCase()) {
      results.push({
        word,
        line: lineNumber,
        column,
        suggestions: [this.capitalize(word)],
        context,
        severity: 'warning',
        type: 'capitalization'
      });
    }

    // Check grammar and style if enabled
    if (this.options.includeGrammar) {
      const grammarIssues = this.checkGrammar(word, line);
      results.push(...grammarIssues.map(issue => ({
        word: issue.word || word,
        suggestions: issue.suggestions || [],
        severity: issue.severity || 'warning',
        type: issue.type || 'grammar',
        line: lineNumber,
        column,
        context
      })));
    }

    return results;
  }

  private isWordCorrect(word: string): boolean {
    // Check against custom dictionaries first
    if (this.customWords.has(word) || this.customWords.has(word.toLowerCase())) {
      return true;
    }

    // Check against common words dictionary
    return this.commonWords.has(word.toLowerCase());
  }

  private getSuggestions(word: string): string[] {
    const suggestions: string[] = [];
    
    // Check if it's a common typo
    const commonTypos: { [key: string]: string } = {
      'teh': 'the',
      'adn': 'and',
      'recieve': 'receive',
      'seperate': 'separate',
      'definately': 'definitely',
      'occured': 'occurred',
      'begining': 'beginning',
      'existance': 'existence',
      'maintainance': 'maintenance',
      'neccessary': 'necessary'
    };

    if (commonTypos[word.toLowerCase()]) {
      suggestions.push(commonTypos[word.toLowerCase()]);
    }

    // Check custom dictionary for similar words
    for (const dictWord of this.customWords) {
      if (this.calculateSimilarity(word, dictWord) > 0.7) {
        suggestions.push(dictWord);
      }
    }

    // Check common words for similar matches
    for (const commonWord of this.commonWords) {
      if (this.calculateSimilarity(word, commonWord) > 0.8) {
        suggestions.push(commonWord);
      }
    }

    return suggestions.slice(0, 5);
  }

  private calculateSimilarity(word1: string, word2: string): number {
    const len1 = word1.length;
    const len2 = word2.length;
    const matrix = Array(len2 + 1).fill(null).map(() => Array(len1 + 1).fill(null));

    for (let i = 0; i <= len1; i++) matrix[0][i] = i;
    for (let j = 0; j <= len2; j++) matrix[j][0] = j;

    for (let j = 1; j <= len2; j++) {
      for (let i = 1; i <= len1; i++) {
        const indicator = word1[i - 1] === word2[j - 1] ? 0 : 1;
        matrix[j][i] = Math.min(
          matrix[j][i - 1] + 1,
          matrix[j - 1][i] + 1,
          matrix[j - 1][i - 1] + indicator
        );
      }
    }

    const distance = matrix[len2][len1];
    return 1 - distance / Math.max(len1, len2);
  }

  private shouldBeCapitalized(word: string): boolean {
    return properNouns.has(word.toLowerCase());
  }

  private capitalize(word: string): string {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }

  private checkGrammar(word: string, line: string): Partial<SpellCheckResult>[] {
    const issues: Partial<SpellCheckResult>[] = [];

    // Basic grammar checks
    if (word === 'its' && line.includes("it's")) {
      issues.push({
        word,
        suggestions: ["it's"],
        severity: 'warning',
        type: 'grammar'
      });
    }

    if (word === "it's" && !line.includes('it is') && !line.includes('it has')) {
      issues.push({
        word,
        suggestions: ['its'],
        severity: 'warning',
        type: 'grammar'
      });
    }

    return issues;
  }

  private getContext(line: string, column: number, wordLength: number): string {
    const start = Math.max(0, column - this.options.contextLength);
    const end = Math.min(line.length, column + wordLength + this.options.contextLength);
    return line.substring(start, end);
  }

  // Public methods for integration
  addCustomWords(words: string[]): void {
    words.forEach(word => this.customWords.add(word));
  }

  removeCustomWords(words: string[]): void {
    words.forEach(word => this.customWords.delete(word));
  }

  updateOptions(options: Partial<SpellCheckOptions>): void {
    this.options = { ...this.options, ...options };
  }

  getStatistics(results: SpellCheckResult[]): {
    totalIssues: number;
    byType: { [key: string]: number };
    bySeverity: { [key: string]: number };
    mostCommonWords: Array<{ word: string; count: number }>;
  } {
    const byType: { [key: string]: number } = {};
    const bySeverity: { [key: string]: number } = {};
    const wordCounts: { [key: string]: number } = {};

    results.forEach(result => {
      byType[result.type] = (byType[result.type] || 0) + 1;
      bySeverity[result.severity] = (bySeverity[result.severity] || 0) + 1;
      wordCounts[result.word] = (wordCounts[result.word] || 0) + 1;
    });

    const mostCommonWords = Object.entries(wordCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([word, count]) => ({ word, count }));

    return {
      totalIssues: results.length,
      byType,
      bySeverity,
      mostCommonWords
    };
  }
}

// Export a default instance for quick use
export const spellChecker = new AdvancedSpellChecker();

// Utility function for checking multiple files
export async function checkMultipleFiles(
  filePaths: string[],
  options?: Partial<SpellCheckOptions>
  ): Promise<{ [filePath: string]: SpellCheckResult[] }> {
  const checker = new AdvancedSpellChecker(options);
  const results: { [filePath: string]: SpellCheckResult[] } = {};

  for (const filePath of filePaths) {
    try {
      results[filePath] = await checker.checkFile(filePath);
  } catch (error) {
    const ts = new Date().toISOString();
    // eslint-disable-next-line no-console
    console.error(`[${ts}] [ERROR] Error checking file ${filePath}:`, error);
    results[filePath] = [];
  }
  }

  return results;
}

// Utility function for generating spell check reports
export function generateSpellCheckReport(
  results: { [filePath: string]: SpellCheckResult[] }
): string {
  let report = '# Spell Check Report\n\n';
  
  const allResults = Object.values(results).flat();
  const stats = new AdvancedSpellChecker().getStatistics(allResults);
  
  report += `## Summary\n`;
  report += `- Total Issues: ${stats.totalIssues}\n`;
  report += `- Files Checked: ${Object.keys(results).length}\n\n`;
  
  report += `### Issues by Type\n`;
  Object.entries(stats.byType).forEach(([type, count]) => {
    report += `- ${type}: ${count}\n`;
  });
  
  report += `\n### Issues by Severity\n`;
  Object.entries(stats.bySeverity).forEach(([severity, count]) => {
    report += `- ${severity}: ${count}\n`;
  });
  
  report += `\n### Most Common Issues\n`;
  stats.mostCommonWords.forEach(({ word, count }) => {
    report += `- "${word}": ${count} occurrences\n`;
  });
  
  report += `\n## Detailed Results\n\n`;
  
  Object.entries(results).forEach(([filePath, fileResults]) => {
    if (fileResults.length > 0) {
      report += `### ${filePath}\n`;
      fileResults.forEach(result => {
        report += `- Line ${result.line}, Column ${result.column}: "${result.word}" (${result.type}, ${result.severity})\n`;
        if (result.suggestions.length > 0) {
          report += `  Suggestions: ${result.suggestions.join(', ')}\n`;
        }
      });
      report += '\n';
    }
  });
  
  return report;
}
