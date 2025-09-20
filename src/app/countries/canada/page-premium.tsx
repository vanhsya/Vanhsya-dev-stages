'use client';

import CountryPagePremiumTemplate from '@/components/CountryPagePremiumTemplate';
import { countryDataPremium } from '@/data/countryDataPremium';
import { Zap, Globe, Building, Heart, GraduationCap, Shield, Users, Star, TrendingUp } from 'lucide-react';

const canadaStats = {
  population: '38.2M',
  gdpPerCapita: '$52,051',
  lifeQuality: '9.2/10',
  languages: ['English', 'French'],
  currency: 'CAD',
  timezone: 'UTC-3.5 to UTC-8',
  capital: 'Ottawa',
  immigrantsPerYear: '400,000+',
  averageSalary: '$65,000',
  unemploymentRate: '5.8%',
  costOfLiving: 'Moderate',
  successRate: '98.7%'
};

const immigrationPrograms = [
  {
    id: 'express-entry',
    name: 'Express Entry',
    category: 'Federal',
    type: 'work',
    description: 'Canada\'s flagship immigration program for skilled workers seeking permanent residence through a points-based system.',
    processingTime: '6-8 months',
    successRate: 98.7,
    minPoints: 440,
    price: 'From $2,499',
    eligibility: [
      'Bachelor\'s degree or equivalent',
      'IELTS 6.5+ (CLB 7)',
      '3+ years skilled work experience',
      'Age 25-35 (optimal)',
      'Valid job offer (preferred)'
    ],
    benefits: [
      'Fastest pathway to PR',
      'No job offer required',
      'Bring spouse and children',
      'Access to healthcare',
      'Path to citizenship in 3 years'
    ],
    steps: [
      'Language test (IELTS/CELPIP)',
      'Educational Credential Assessment',
      'Create Express Entry profile',
      'Receive Invitation to Apply',
      'Submit complete application'
    ],
    icon: Zap,
    color: 'from-emerald-500 to-green-600',
    bgGlow: 'bg-emerald-500/10',
    popular: true
  },
  {
    id: 'pnp',
    name: 'Provincial Nominee Program',
    category: 'Provincial',
    type: 'work',
    description: 'Province-specific programs targeting candidates with skills needed in particular regions of Canada.',
    processingTime: '12-18 months',
    successRate: 96.5,
    minPoints: 600,
    price: 'From $3,299',
    eligibility: [
      'Relevant education/experience',
      'Language proficiency',
      'Connection to province',
      'Job offer (some programs)',
      'Intention to live in province'
    ],
    benefits: [
      '600 additional CRS points',
      'Province-specific opportunities',
      'Lower competition',
      'Regional job market access',
      'Community support networks'
    ],
    steps: [
      'Research provincial programs',
      'Submit provincial application',
      'Receive provincial nomination',
      'Apply through Express Entry',
      'Complete federal process'
    ],
    icon: Globe,
    color: 'from-blue-500 to-cyan-600',
    bgGlow: 'bg-blue-500/10'
  },
  {
    id: 'startup-visa',
    name: 'Start-up Visa Program',
    category: 'Business',
    type: 'business',
    description: 'For entrepreneurs with innovative business ideas and support from designated Canadian organizations.',
    processingTime: '12-16 months',
    successRate: 94.2,
    minPoints: null,
    price: 'From $4,999',
    eligibility: [
      'Qualifying business idea',
      'Letter of support from designated organization',
      'Sufficient settlement funds',
      'Language proficiency (CLB 5+)',
      'No criminal record'
    ],
    benefits: [
      'Immediate work permit',
      'Path to permanent residence',
      'Access to Canadian market',
      'Investor network access',
      'Family accompaniment'
    ],
    steps: [
      'Develop business proposal',
      'Secure designated organization support',
      'Submit application',
      'Receive work permit',
      'Establish business in Canada'
    ],
    icon: Building,
    color: 'from-purple-500 to-violet-600',
    bgGlow: 'bg-purple-500/10'
  },
  {
    id: 'family-sponsorship',
    name: 'Family Sponsorship',
    category: 'Family',
    type: 'family',
    description: 'Reunite with Canadian citizens or permanent residents who can sponsor eligible family members.',
    processingTime: '8-12 months',
    successRate: 99.1,
    minPoints: null,
    price: 'From $2,199',
    eligibility: [
      'Eligible relationship to sponsor',
      'Sponsor meets income requirements',
      'Sponsor is Canadian citizen/PR',
      'No criminal record',
      'Medical examinations'
    ],
    benefits: [
      'Direct path to permanent residence',
      'No points requirement',
      'Family reunification',
      'Sponsor support',
      'Access to settlement services'
    ],
    steps: [
      'Confirm eligibility',
      'Gather required documents',
      'Submit sponsorship application',
      'Principal applicant applies',
      'Complete landing process'
    ],
    icon: Heart,
    color: 'from-rose-500 to-pink-600',
    bgGlow: 'bg-rose-500/10'
  },
  {
    id: 'study-permit',
    name: 'Study Permit',
    category: 'Education',
    type: 'study',
    description: 'Study at designated learning institutions and gain valuable Canadian education and work experience.',
    processingTime: '4-12 weeks',
    successRate: 97.8,
    minPoints: null,
    price: 'From $1,899',
    eligibility: [
      'Acceptance at designated institution',
      'Proof of financial support',
      'Language proficiency',
      'No criminal record',
      'Medical exam (if required)'
    ],
    benefits: [
      'World-class education',
      'Work while studying (20h/week)',
      'Post-graduation work permit',
      'Path to permanent residence',
      'Spouse work permit eligible'
    ],
    steps: [
      'Apply to Canadian institution',
      'Receive letter of acceptance',
      'Apply for study permit',
      'Prepare for arrival',
      'Maintain status while studying'
    ],
    icon: GraduationCap,
    color: 'from-amber-500 to-orange-600',
    bgGlow: 'bg-amber-500/10'
  }
];

const provinces = [
  { name: 'Ontario', capital: 'Toronto', population: '14.8M', flag: '🏢', opportunities: 'Tech, Finance, Manufacturing' },
  { name: 'Quebec', capital: 'Quebec City', population: '8.5M', flag: '🇫🇷', opportunities: 'Aerospace, Mining, Agriculture' },
  { name: 'British Columbia', capital: 'Victoria', population: '5.2M', flag: '🏔️', opportunities: 'Tech, Film, Tourism' },
  { name: 'Alberta', capital: 'Edmonton', population: '4.4M', flag: '⛽', opportunities: 'Energy, Agriculture, Tech' },
  { name: 'Manitoba', capital: 'Winnipeg', population: '1.4M', flag: '🌾', opportunities: 'Agriculture, Manufacturing' },
  { name: 'Saskatchewan', capital: 'Regina', population: '1.2M', flag: '🚜', opportunities: 'Mining, Agriculture' }
];

const livingCosts = [
  { category: 'Housing (1BR)', cost: '$1,200-2,500', description: 'Monthly rent varies by city' },
  { category: 'Groceries', cost: '$300-500', description: 'Monthly for one person' },
  { category: 'Transportation', cost: '$120-150', description: 'Monthly public transit' },
  { category: 'Utilities', cost: '$100-150', description: 'Monthly (electricity, heating)' },
  { category: 'Internet', cost: '$60-80', description: 'Monthly high-speed' },
  { category: 'Healthcare', cost: 'Free', description: 'Universal healthcare system' }
];

const benefits = [
  {
    title: 'Universal Healthcare',
    description: 'Free medical care for all residents',
    icon: Shield,
    color: 'text-green-400'
  },
  {
    title: 'Quality Education',
    description: 'World-renowned universities and schools',
    icon: GraduationCap,
    color: 'text-blue-400'
  },
  {
    title: 'Social Safety Net',
    description: 'Employment insurance and social assistance',
    icon: Users,
    color: 'text-purple-400'
  },
  {
    title: 'Multicultural Society',
    description: 'Welcoming and diverse communities',
    icon: Globe,
    color: 'text-amber-400'
  },
  {
    title: 'Beautiful Nature',
    description: 'Stunning landscapes and outdoor recreation',
    icon: Star,
    color: 'text-emerald-400'
  },
  {
    title: 'Strong Economy',
    description: 'Stable job market and growth opportunities',
    icon: TrendingUp,
    color: 'text-cyan-400'
  }
];

export default function CanadaPremiumPage() {
  const canadaData = countryDataPremium.canada;

  if (!canadaData) {
    return <div>Country data not found</div>;
  }

  return <CountryPagePremiumTemplate countryData={canadaData} />;
}
