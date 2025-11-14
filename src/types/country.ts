export interface Country {
  id: string;
  name: string;
  flag: string;
  region: string;
  capital: string;
  population: string;
  gdpPerCapita: string;
  lifeQuality: number;
  languages: string[];
  currency: string;
  timezone: string;
  description: string;
  highlights: string[];
  programs: Program[];
  stats: CountryStats;
  color: string;
  bgGlow: string;
  popular?: boolean;
  trending?: boolean;
  revolutionaryFeatures: string[];
  quantumScore: number;
  aiRecommendation: string;
}

export interface Program {
  name: string;
  type: string;
  processingTime: string;
  successRate: number;
  minPoints?: number | null;
}

export interface CountryStats {
  immigrantsPerYear: string;
  averageSalary: string;
  unemploymentRate: string;
  costOfLiving: string;
}