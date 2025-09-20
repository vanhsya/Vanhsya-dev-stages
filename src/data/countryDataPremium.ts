import { 
  Users, 
  TrendingUp, 
  Globe, 
  Star, 
  CheckCircle, 
  DollarSign,
  Award,
  Shield,
  Clock,
  Briefcase,
  GraduationCap,
  Heart,
  Building,
  Zap,
  MapPin,
  Plane,
  Home,
  Car,
  Utensils,
  ShoppingBag,
  Gamepad2,
  Wifi,
  Phone,
  Lightbulb,
  TreePine,
  Mountain,
  Waves,
  Sun
} from 'lucide-react';

export interface CountryData {
  name: string;
  flag: string;
  flagEmoji: string;
  stats: {
    population: string;
    gdpPerCapita: string;
    lifeQuality: string;
    languages: string[];
    currency: string;
    timezone: string;
    capital: string;
    immigrantsPerYear: string;
    averageSalary: string;
    unemploymentRate: string;
    costOfLiving: string;
    successRate: string;
  };
  immigrationPrograms: Array<{
    id: string;
    name: string;
    category: string;
    type: 'work' | 'study' | 'business' | 'investment';
    description: string;
    processingTime: string;
    successRate: number;
    minPoints: number | null;
    price: string;
    eligibility: string[];
    benefits: string[];
    steps: string[];
    icon: any;
    color: string;
    bgGlow: string;
    popular?: boolean;
  }>;
  provinces: Array<{
    name: string;
    capital: string;
    population: string;
    flag: string;
    opportunities: string;
  }>;
  livingCosts: Array<{
    category: string;
    cost: string;
    description: string;
  }>;
  benefits: Array<{
    title: string;
    description: string;
    icon: any;
    color: string;
  }>;
  heroTitle: string;
  heroSubtitle: string;
  ctaTitle: string;
  ctaDescription: string;
  phoneNumber: string;
  backgroundGradient: string;
  primaryColor: string;
  secondaryColor: string;
}

export const countryDataPremium: Record<string, CountryData> = {
  canada: {
    name: 'Canada',
    flag: '🇨🇦',
    flagEmoji: '🍁',
    stats: {
      population: '38.2M',
      gdpPerCapita: '$52,051',
      lifeQuality: '#1 Global',
      languages: ['English', 'French'],
      currency: 'CAD',
      timezone: 'UTC-3.5 to UTC-8',
      capital: 'Ottawa',
      immigrantsPerYear: '400,000+',
      averageSalary: '$65,000',
      unemploymentRate: '5.2%',
      costOfLiving: '15% above global avg',
      successRate: '85%'
    },
    immigrationPrograms: [
      {
        id: 'express-entry',
        name: 'Express Entry',
        category: 'Federal Skilled Worker',
        type: 'work',
        description: 'The fastest pathway to Canadian permanent residence for skilled workers with comprehensive ranking system.',
        processingTime: '6-8 months',
        successRate: 92,
        minPoints: 470,
        price: 'CAD $2,500',
        eligibility: [
          'Bachelor\'s degree or equivalent',
          'Minimum 1 year skilled work experience',
          'IELTS 6.0+ or equivalent language test',
          'Age 18-35 for maximum points',
          'Proof of funds (CAD $13,310 for single)'
        ],
        benefits: [
          'Permanent residence status',
          'Access to universal healthcare',
          'Work anywhere in Canada',
          'Path to citizenship in 3 years',
          'Sponsor family members'
        ],
        steps: [
          'Complete language test and credential assessment',
          'Create Express Entry profile',
          'Receive Invitation to Apply (ITA)',
          'Submit complete application with documents',
          'Medical exam and background check',
          'Receive Confirmation of Permanent Residence'
        ],
        icon: Briefcase,
        color: 'from-blue-500 to-cyan-600',
        bgGlow: 'shadow-blue-500/25',
        popular: true
      },
      {
        id: 'pnp',
        name: 'Provincial Nominee Program',
        category: 'Provincial Immigration',
        type: 'work',
        description: 'Province-specific immigration programs designed to meet local economic needs and labor market demands.',
        processingTime: '12-18 months',
        successRate: 88,
        minPoints: null,
        price: 'CAD $3,200',
        eligibility: [
          'Job offer from provincial employer',
          'Skills matching provincial needs',
          'Intention to live in nominating province',
          'Meet provincial language requirements',
          'Sufficient settlement funds'
        ],
        benefits: [
          'Lower competition than Express Entry',
          'Province-specific job opportunities',
          'Community support programs',
          'Faster processing in some provinces',
          'Additional points for Express Entry'
        ],
        steps: [
          'Research provincial requirements',
          'Apply to provincial program',
          'Receive provincial nomination',
          'Apply for permanent residence',
          'Complete medical and security checks',
          'Land in Canada as permanent resident'
        ],
        icon: MapPin,
        color: 'from-green-500 to-emerald-600',
        bgGlow: 'shadow-green-500/25'
      },
      {
        id: 'study-permit',
        name: 'Study Permit',
        category: 'Student Visa',
        type: 'study',
        description: 'Study at world-renowned Canadian institutions with pathways to permanent residence after graduation.',
        processingTime: '4-12 weeks',
        successRate: 78,
        minPoints: null,
        price: 'CAD $1,800',
        eligibility: [
          'Acceptance letter from Canadian institution',
          'Proof of financial support',
          'No criminal record',
          'Medical exam (if required)',
          'Ties to home country'
        ],
        benefits: [
          'Work 20 hours/week during studies',
          'Full-time work during breaks',
          'Post-graduation work permit eligible',
          'Pathway to permanent residence',
          'Bring spouse and children'
        ],
        steps: [
          'Apply and get accepted to Canadian school',
          'Gather required documents',
          'Submit study permit application',
          'Attend visa interview (if required)',
          'Receive study permit',
          'Travel to Canada and begin studies'
        ],
        icon: GraduationCap,
        color: 'from-purple-500 to-pink-600',
        bgGlow: 'shadow-purple-500/25'
      }
    ],
    provinces: [
      {
        name: 'Ontario',
        capital: 'Toronto',
        population: '14.8M',
        flag: '🏢',
        opportunities: 'Tech hub, finance, manufacturing, healthcare'
      },
      {
        name: 'British Columbia',
        capital: 'Victoria',
        population: '5.1M',
        flag: '🏔️',
        opportunities: 'Tech, film, tourism, natural resources'
      },
      {
        name: 'Alberta',
        capital: 'Edmonton',
        population: '4.4M',
        flag: '⛽',
        opportunities: 'Energy, agriculture, technology'
      },
      {
        name: 'Quebec',
        capital: 'Quebec City',
        population: '8.5M',
        flag: '🇫🇷',
        opportunities: 'Aerospace, gaming, AI, manufacturing'
      }
    ],
    livingCosts: [
      {
        category: 'Housing (1BR)',
        cost: 'CAD $1,200-2,500',
        description: 'Monthly rent varies by city and province'
      },
      {
        category: 'Groceries',
        cost: 'CAD $300-500',
        description: 'Monthly food expenses for one person'
      },
      {
        category: 'Transportation',
        cost: 'CAD $100-150',
        description: 'Public transit monthly pass'
      },
      {
        category: 'Utilities',
        cost: 'CAD $150-200',
        description: 'Electricity, heating, water, internet'
      }
    ],
    benefits: [
      {
        title: 'Universal Healthcare',
        description: 'Free medical care for all residents including doctor visits, hospital stays, and emergency services.',
        icon: Heart,
        color: 'text-red-400'
      },
      {
        title: 'Quality Education',
        description: 'World-class education system with affordable tuition and excellent universities.',
        icon: GraduationCap,
        color: 'text-blue-400'
      },
      {
        title: 'Natural Beauty',
        description: 'Stunning landscapes from mountains to lakes, perfect for outdoor enthusiasts.',
        icon: Mountain,
        color: 'text-green-400'
      },
      {
        title: 'Multicultural Society',
        description: 'Welcoming diverse communities with strong support for newcomers.',
        icon: Globe,
        color: 'text-purple-400'
      },
      {
        title: 'Strong Economy',
        description: 'Stable job market with opportunities across various industries.',
        icon: TrendingUp,
        color: 'text-yellow-400'
      },
      {
        title: 'Social Benefits',
        description: 'Comprehensive social safety net including employment insurance and pensions.',
        icon: Shield,
        color: 'text-cyan-400'
      }
    ],
    heroTitle: 'Your Canadian Dream Starts Here',
    heroSubtitle: 'Experience world-class quality of life, universal healthcare, and endless opportunities in one of the world\'s most welcoming countries.',
    ctaTitle: 'Ready to Start Your Canadian Journey?',
    ctaDescription: 'Get expert guidance from licensed immigration consultants and increase your chances of success with personalized support every step of the way.',
    phoneNumber: '+1-800-VANHSYA',
    backgroundGradient: 'bg-gradient-to-br from-red-900/20 via-neutral-900 to-red-800/20',
    primaryColor: 'red',
    secondaryColor: 'orange'
  },

  australia: {
    name: 'Australia',
    flag: '🇦🇺',
    flagEmoji: '🦘',
    stats: {
      population: '25.7M',
      gdpPerCapita: '$55,060',
      lifeQuality: '#3 Global',
      languages: ['English'],
      currency: 'AUD',
      timezone: 'UTC+8 to UTC+11',
      capital: 'Canberra',
      immigrantsPerYear: '160,000+',
      averageSalary: '$85,000',
      unemploymentRate: '3.5%',
      costOfLiving: '20% above global avg',
      successRate: '82%'
    },
    immigrationPrograms: [
      {
        id: 'skilled-independent',
        name: 'Skilled Independent Visa',
        category: 'Points-based System',
        type: 'work',
        description: 'For skilled workers who want to live and work permanently anywhere in Australia without sponsorship.',
        processingTime: '8-12 months',
        successRate: 85,
        minPoints: 65,
        price: 'AUD $4,240',
        eligibility: [
          'Age under 45 years',
          'Competent English (IELTS 6.0+)',
          'Skilled occupation on relevant list',
          'Positive skills assessment',
          'Meet health and character requirements'
        ],
        benefits: [
          'Live and work anywhere in Australia',
          'Include family members in application',
          'Access to Medicare healthcare',
          'Path to Australian citizenship',
          'Travel to and from Australia for 5 years'
        ],
        steps: [
          'Skills assessment for your occupation',
          'English language test',
          'Submit Expression of Interest',
          'Receive invitation to apply',
          'Lodge visa application',
          'Health checks and character assessment'
        ],
        icon: Briefcase,
        color: 'from-blue-500 to-green-600',
        bgGlow: 'shadow-blue-500/25',
        popular: true
      },
      {
        id: 'employer-sponsored',
        name: 'Employer Sponsored Visa',
        category: 'Work Sponsorship',
        type: 'work',
        description: 'For skilled workers with an Australian employer willing to sponsor them for permanent residence.',
        processingTime: '12-18 months',
        successRate: 90,
        minPoints: null,
        price: 'AUD $4,640',
        eligibility: [
          'Job offer from approved Australian employer',
          'Skills and qualifications for the position',
          'At least 3 years relevant work experience',
          'Competent English language skills',
          'Meet health and character requirements'
        ],
        benefits: [
          'Permanent residence from day one',
          'Work for sponsoring employer initially',
          'Include family in application',
          'Access to social services',
          'Pathway to citizenship'
        ],
        steps: [
          'Find approved sponsor employer',
          'Employer lodges nomination',
          'Skills assessment (if required)',
          'Lodge visa application',
          'Medical and character checks',
          'Visa grant and travel to Australia'
        ],
        icon: Building,
        color: 'from-orange-500 to-red-600',
        bgGlow: 'shadow-orange-500/25'
      },
      {
        id: 'student-visa',
        name: 'Student Visa',
        category: 'Education Pathway',
        type: 'study',
        description: 'Study at world-class Australian institutions with work rights and post-study opportunities.',
        processingTime: '4-6 weeks',
        successRate: 75,
        minPoints: null,
        price: 'AUD $650',
        eligibility: [
          'Enrollment in registered course',
          'Genuine Temporary Entrant requirement',
          'Financial capacity to support studies',
          'English language proficiency',
          'Health insurance coverage'
        ],
        benefits: [
          'Work up to 48 hours per fortnight',
          'Bring family members',
          'Post-study work visa eligible',
          'Access to world-class education',
          'Pathway to permanent residence'
        ],
        steps: [
          'Choose course and institution',
          'Apply and receive offer letter',
          'Arrange health insurance',
          'Lodge student visa application',
          'Attend interview if required',
          'Receive visa and travel to Australia'
        ],
        icon: GraduationCap,
        color: 'from-purple-500 to-blue-600',
        bgGlow: 'shadow-purple-500/25'
      }
    ],
    provinces: [
      {
        name: 'New South Wales',
        capital: 'Sydney',
        population: '8.2M',
        flag: '🏙️',
        opportunities: 'Finance, tech, tourism, education'
      },
      {
        name: 'Victoria',
        capital: 'Melbourne',
        population: '6.7M',
        flag: '☕',
        opportunities: 'Arts, culture, manufacturing, sports'
      },
      {
        name: 'Queensland',
        capital: 'Brisbane',
        population: '5.2M',
        flag: '🌴',
        opportunities: 'Tourism, mining, agriculture, tech'
      },
      {
        name: 'Western Australia',
        capital: 'Perth',
        population: '2.7M',
        flag: '⛏️',
        opportunities: 'Mining, energy, agriculture'
      }
    ],
    livingCosts: [
      {
        category: 'Housing (1BR)',
        cost: 'AUD $1,500-3,000',
        description: 'Monthly rent in major cities'
      },
      {
        category: 'Groceries',
        cost: 'AUD $400-600',
        description: 'Monthly food expenses for one person'
      },
      {
        category: 'Transportation',
        cost: 'AUD $150-200',
        description: 'Public transport monthly pass'
      },
      {
        category: 'Utilities',
        cost: 'AUD $200-300',
        description: 'Electricity, gas, water, internet'
      }
    ],
    benefits: [
      {
        title: 'Medicare Healthcare',
        description: 'Universal healthcare system providing free or subsidized medical services.',
        icon: Heart,
        color: 'text-red-400'
      },
      {
        title: 'Beach Lifestyle',
        description: 'World-famous beaches and outdoor lifestyle with year-round sunshine.',
        icon: Waves,
        color: 'text-blue-400'
      },
      {
        title: 'Strong Economy',
        description: 'Robust economy with high wages and excellent job opportunities.',
        icon: TrendingUp,
        color: 'text-green-400'
      },
      {
        title: 'Multicultural Society',
        description: 'Diverse, welcoming communities from around the world.',
        icon: Globe,
        color: 'text-purple-400'
      },
      {
        title: 'Work-Life Balance',
        description: 'Strong emphasis on work-life balance with generous leave policies.',
        icon: Sun,
        color: 'text-yellow-400'
      },
      {
        title: 'Education Excellence',
        description: 'World-renowned universities and education system.',
        icon: GraduationCap,
        color: 'text-cyan-400'
      }
    ],
    heroTitle: 'Live the Australian Dream',
    heroSubtitle: 'Discover endless opportunities, stunning landscapes, and a laid-back lifestyle in the land down under.',
    ctaTitle: 'Ready to Make Australia Home?',
    ctaDescription: 'Start your Australian immigration journey with expert guidance and personalized support from our licensed migration agents.',
    phoneNumber: '+61-1800-VANHSYA',
    backgroundGradient: 'bg-gradient-to-br from-blue-900/20 via-neutral-900 to-green-800/20',
    primaryColor: 'blue',
    secondaryColor: 'green'
  },

  usa: {
    name: 'United States',
    flag: '🇺🇸',
    flagEmoji: '🦅',
    stats: {
      population: '331M',
      gdpPerCapita: '$70,249',
      lifeQuality: '#17 Global',
      languages: ['English'],
      currency: 'USD',
      timezone: 'UTC-5 to UTC-10',
      capital: 'Washington D.C.',
      immigrantsPerYear: '1,000,000+',
      averageSalary: '$75,000',
      unemploymentRate: '3.7%',
      costOfLiving: '25% above global avg',
      successRate: '65%'
    },
    immigrationPrograms: [
      {
        id: 'eb1-extraordinary',
        name: 'EB-1 Extraordinary Ability',
        category: 'Employment-Based',
        type: 'work',
        description: 'For individuals with extraordinary ability in sciences, arts, education, business, or athletics.',
        processingTime: '8-12 months',
        successRate: 88,
        minPoints: null,
        price: '$2,500',
        eligibility: [
          'Extraordinary ability in your field',
          'National or international recognition',
          'Evidence of sustained acclaim',
          'Coming to continue work in area of expertise',
          'No job offer required'
        ],
        benefits: [
          'No job offer required',
          'Self-petition allowed',
          'Permanent residence for family',
          'Work anywhere in the US',
          'Path to US citizenship'
        ],
        steps: [
          'Gather evidence of extraordinary ability',
          'File I-140 petition',
          'Wait for petition approval',
          'File I-485 or consular processing',
          'Attend interview if required',
          'Receive green card'
        ],
        icon: Star,
        color: 'from-yellow-500 to-orange-600',
        bgGlow: 'shadow-yellow-500/25',
        popular: true
      },
      {
        id: 'h1b-specialty',
        name: 'H-1B Specialty Occupation',
        category: 'Temporary Work',
        type: 'work',
        description: 'For professionals in specialty occupations requiring theoretical and practical application of specialized knowledge.',
        processingTime: '3-6 months',
        successRate: 72,
        minPoints: null,
        price: '$1,710',
        eligibility: [
          'Bachelor\'s degree or equivalent',
          'Job offer from US employer',
          'Specialty occupation position',
          'Employer-employee relationship',
          'Prevailing wage requirements'
        ],
        benefits: [
          'Work in the United States',
          'Dual intent visa',
          'Bring spouse and children',
          'Path to permanent residence',
          'Renewable up to 6 years'
        ],
        steps: [
          'Employer files Labor Condition Application',
          'Employer submits H-1B petition',
          'Wait for lottery selection (if applicable)',
          'Petition processing and approval',
          'Apply for visa at consulate',
          'Enter US and begin work'
        ],
        icon: Briefcase,
        color: 'from-blue-500 to-purple-600',
        bgGlow: 'shadow-blue-500/25'
      },
      {
        id: 'f1-student',
        name: 'F-1 Student Visa',
        category: 'Academic Study',
        type: 'study',
        description: 'For full-time students enrolled in academic programs at US colleges and universities.',
        processingTime: '2-8 weeks',
        successRate: 78,
        minPoints: null,
        price: '$350',
        eligibility: [
          'Acceptance at SEVP-approved school',
          'Full-time enrollment',
          'Financial support proof',
          'Ties to home country',
          'English proficiency'
        ],
        benefits: [
          'Study at top US universities',
          'On-campus work authorization',
          'Optional Practical Training (OPT)',
          'STEM extension available',
          'Path to work visas'
        ],
        steps: [
          'Apply and get accepted to US school',
          'Receive Form I-20',
          'Pay SEVIS fee',
          'Complete DS-160 application',
          'Schedule visa interview',
          'Attend interview and receive visa'
        ],
        icon: GraduationCap,
        color: 'from-green-500 to-blue-600',
        bgGlow: 'shadow-green-500/25'
      }
    ],
    provinces: [
      {
        name: 'California',
        capital: 'Sacramento',
        population: '39.5M',
        flag: '🌴',
        opportunities: 'Tech, entertainment, agriculture, aerospace'
      },
      {
        name: 'New York',
        capital: 'Albany',
        population: '19.8M',
        flag: '🗽',
        opportunities: 'Finance, media, real estate, fashion'
      },
      {
        name: 'Texas',
        capital: 'Austin',
        population: '29.1M',
        flag: '🤠',
        opportunities: 'Energy, tech, aerospace, agriculture'
      },
      {
        name: 'Florida',
        capital: 'Tallahassee',
        population: '21.5M',
        flag: '🏖️',
        opportunities: 'Tourism, aerospace, agriculture, international trade'
      }
    ],
    livingCosts: [
      {
        category: 'Housing (1BR)',
        cost: '$1,200-4,000',
        description: 'Monthly rent varies significantly by location'
      },
      {
        category: 'Groceries',
        cost: '$300-500',
        description: 'Monthly food expenses for one person'
      },
      {
        category: 'Transportation',
        cost: '$100-200',
        description: 'Public transit or car expenses'
      },
      {
        category: 'Healthcare',
        cost: '$300-800',
        description: 'Health insurance monthly premium'
      }
    ],
    benefits: [
      {
        title: 'Economic Opportunities',
        description: 'World\'s largest economy with unparalleled business and career opportunities.',
        icon: TrendingUp,
        color: 'text-green-400'
      },
      {
        title: 'Innovation Hub',
        description: 'Leading center for technology, research, and entrepreneurship.',
        icon: Lightbulb,
        color: 'text-yellow-400'
      },
      {
        title: 'Educational Excellence',
        description: 'Home to world\'s top universities and research institutions.',
        icon: GraduationCap,
        color: 'text-blue-400'
      },
      {
        title: 'Cultural Diversity',
        description: 'Melting pot of cultures with opportunities for everyone.',
        icon: Globe,
        color: 'text-purple-400'
      },
      {
        title: 'Geographic Diversity',
        description: 'From beaches to mountains, deserts to forests - every landscape imaginable.',
        icon: Mountain,
        color: 'text-cyan-400'
      },
      {
        title: 'Freedom & Rights',
        description: 'Strong constitutional protections and individual freedoms.',
        icon: Shield,
        color: 'text-red-400'
      }
    ],
    heroTitle: 'Pursue the American Dream',
    heroSubtitle: 'Unlock unlimited opportunities in the world\'s most dynamic economy and diverse society.',
    ctaTitle: 'Ready to Start Your American Journey?',
    ctaDescription: 'Navigate the complex US immigration system with expert guidance and maximize your chances of success.',
    phoneNumber: '+1-800-VANHSYA',
    backgroundGradient: 'bg-gradient-to-br from-blue-900/20 via-neutral-900 to-red-800/20',
    primaryColor: 'blue',
    secondaryColor: 'red'
  },

  uk: {
    name: 'United Kingdom',
    flag: '🇬🇧',
    flagEmoji: '👑',
    stats: {
      population: '67.3M',
      gdpPerCapita: '$46,344',
      lifeQuality: '#13 Global',
      languages: ['English'],
      currency: 'GBP',
      timezone: 'UTC+0 to UTC+1',
      capital: 'London',
      immigrantsPerYear: '300,000+',
      averageSalary: '£35,000',
      unemploymentRate: '3.8%',
      costOfLiving: '18% above global avg',
      successRate: '75%'
    },
    immigrationPrograms: [
      {
        id: 'skilled-worker',
        name: 'Skilled Worker Visa',
        category: 'Points-Based System',
        type: 'work',
        description: 'For skilled workers with a job offer from a UK employer with a valid sponsor license.',
        processingTime: '3-8 weeks',
        successRate: 85,
        minPoints: 70,
        price: '£1,420',
        eligibility: [
          'Job offer from licensed UK sponsor',
          'Job at appropriate skill level',
          'English language requirement',
          'Minimum salary threshold',
          'Maintenance funds requirement'
        ],
        benefits: [
          'Work in the UK for up to 5 years',
          'Bring family members',
          'Apply for settlement after 5 years',
          'Access to NHS healthcare',
          'Path to British citizenship'
        ],
        steps: [
          'Secure job offer from UK sponsor',
          'Employer issues Certificate of Sponsorship',
          'Complete online application',
          'Book and attend biometric appointment',
          'Provide supporting documents',
          'Receive decision and visa'
        ],
        icon: Briefcase,
        color: 'from-blue-500 to-red-600',
        bgGlow: 'shadow-blue-500/25',
        popular: true
      },
      {
        id: 'global-talent',
        name: 'Global Talent Visa',
        category: 'Exceptional Talent',
        type: 'work',
        description: 'For leaders or potential leaders in academia, research, arts, culture, or digital technology.',
        processingTime: '8-12 weeks',
        successRate: 78,
        minPoints: null,
        price: '£716',
        eligibility: [
          'Exceptional talent or promise in field',
          'Endorsement from recognized body',
          'Evidence of achievements',
          'No job offer required',
          'Maintenance funds requirement'
        ],
        benefits: [
          'No job offer required',
          'Work for any employer',
          'Bring family members',
          'Fast track to settlement',
          'Path to British citizenship'
        ],
        steps: [
          'Apply for endorsement',
          'Gather evidence of talent',
          'Submit visa application',
          'Attend biometric appointment',
          'Provide supporting documents',
          'Receive visa decision'
        ],
        icon: Star,
        color: 'from-purple-500 to-pink-600',
        bgGlow: 'shadow-purple-500/25'
      },
      {
        id: 'student-visa',
        name: 'Student Visa',
        category: 'Education Route',
        type: 'study',
        description: 'For students aged 16 or over who want to study at a higher education provider in the UK.',
        processingTime: '3-6 weeks',
        successRate: 82,
        minPoints: null,
        price: '£363',
        eligibility: [
          'Unconditional offer from licensed sponsor',
          'English language requirement',
          'Financial requirement met',
          'Genuine student requirement',
          'Academic progression requirement'
        ],
        benefits: [
          'Study at world-class institutions',
          'Work up to 20 hours per week',
          'Bring dependents (certain courses)',
          'Graduate route available',
          'Path to work visas'
        ],
        steps: [
          'Receive offer from UK institution',
          'Get Confirmation of Acceptance',
          'Complete online application',
          'Pay visa fee and healthcare surcharge',
          'Attend biometric appointment',
          'Receive visa decision'
        ],
        icon: GraduationCap,
        color: 'from-green-500 to-blue-600',
        bgGlow: 'shadow-green-500/25'
      }
    ],
    provinces: [
      {
        name: 'England',
        capital: 'London',
        population: '56.3M',
        flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
        opportunities: 'Finance, tech, creative industries, manufacturing'
      },
      {
        name: 'Scotland',
        capital: 'Edinburgh',
        population: '5.5M',
        flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
        opportunities: 'Energy, whisky, tourism, life sciences'
      },
      {
        name: 'Wales',
        capital: 'Cardiff',
        population: '3.1M',
        flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿',
        opportunities: 'Manufacturing, agriculture, tourism'
      },
      {
        name: 'Northern Ireland',
        capital: 'Belfast',
        population: '1.9M',
        flag: '🍀',
        opportunities: 'Agriculture, manufacturing, services'
      }
    ],
    livingCosts: [
      {
        category: 'Housing (1BR)',
        cost: '£800-2,500',
        description: 'Monthly rent varies by region'
      },
      {
        category: 'Groceries',
        cost: '£200-350',
        description: 'Monthly food expenses for one person'
      },
      {
        category: 'Transportation',
        cost: '£60-150',
        description: 'Public transport monthly pass'
      },
      {
        category: 'Utilities',
        cost: '£100-200',
        description: 'Gas, electricity, water, internet'
      }
    ],
    benefits: [
      {
        title: 'NHS Healthcare',
        description: 'Free healthcare at the point of use through the National Health Service.',
        icon: Heart,
        color: 'text-red-400'
      },
      {
        title: 'Rich History',
        description: 'Immerse yourself in centuries of history, culture, and tradition.',
        icon: Building,
        color: 'text-yellow-400'
      },
      {
        title: 'Global Gateway',
        description: 'Perfect location for accessing Europe and global markets.',
        icon: Globe,
        color: 'text-blue-400'
      },
      {
        title: 'Education Heritage',
        description: 'Home to some of the world\'s oldest and most prestigious universities.',
        icon: GraduationCap,
        color: 'text-purple-400'
      },
      {
        title: 'Work-Life Balance',
        description: 'Strong employment rights and generous holiday allowances.',
        icon: Shield,
        color: 'text-green-400'
      },
      {
        title: 'Cultural Diversity',
        description: 'Multicultural society with vibrant communities from around the world.',
        icon: Star,
        color: 'text-cyan-400'
      }
    ],
    heroTitle: 'Make Britain Your Home',
    heroSubtitle: 'Experience rich history, world-class education, and endless opportunities in the heart of Europe.',
    ctaTitle: 'Ready to Begin Your UK Journey?',
    ctaDescription: 'Navigate the UK immigration system with confidence and expert support from our qualified advisors.',
    phoneNumber: '+44-800-VANHSYA',
    backgroundGradient: 'bg-gradient-to-br from-blue-900/20 via-neutral-900 to-red-800/20',
    primaryColor: 'blue',
    secondaryColor: 'red'
  },

  germany: {
    name: 'Germany',
    flag: '🇩🇪',
    flagEmoji: '🍺',
    stats: {
      population: '83.2M',
      gdpPerCapita: '$53,259',
      lifeQuality: '#7 Global',
      languages: ['German'],
      currency: 'EUR',
      timezone: 'UTC+1 to UTC+2',
      capital: 'Berlin',
      immigrantsPerYear: '400,000+',
      averageSalary: '€50,000',
      unemploymentRate: '3.1%',
      costOfLiving: '10% above global avg',
      successRate: '80%'
    },
    immigrationPrograms: [
      {
        id: 'eu-blue-card',
        name: 'EU Blue Card',
        category: 'Skilled Professional',
        type: 'work',
        description: 'For highly qualified professionals with university degrees and job offers in Germany.',
        processingTime: '2-3 months',
        successRate: 88,
        minPoints: null,
        price: '€100',
        eligibility: [
          'University degree or equivalent',
          'Job offer with minimum salary',
          'Employment contract',
          'Health insurance coverage',
          'Clean criminal record'
        ],
        benefits: [
          'Work and live in Germany',
          'Bring family members',
          'Permanent residence after 21-33 months',
          'Travel within EU',
          'Path to German citizenship'
        ],
        steps: [
          'Secure job offer in Germany',
          'Gather required documents',
          'Apply at German consulate',
          'Attend visa interview',
          'Receive Blue Card',
          'Register in Germany'
        ],
        icon: Briefcase,
        color: 'from-blue-500 to-yellow-600',
        bgGlow: 'shadow-blue-500/25',
        popular: true
      },
      {
        id: 'job-seeker-visa',
        name: 'Job Seeker Visa',
        category: 'Job Search',
        type: 'work',
        description: 'For qualified professionals to search for employment in Germany for up to 6 months.',
        processingTime: '4-6 weeks',
        successRate: 75,
        minPoints: null,
        price: '€75',
        eligibility: [
          'University degree recognized in Germany',
          'Minimum 5 years work experience',
          'Proof of financial resources',
          'Health insurance coverage',
          'Basic German language skills preferred'
        ],
        benefits: [
          'Search for jobs in Germany',
          '6-month stay period',
          'Convert to work visa',
          'No job offer required initially',
          'Explore German job market'
        ],
        steps: [
          'Credential recognition process',
          'Gather financial proof',
          'Apply at German consulate',
          'Attend visa interview',
          'Receive job seeker visa',
          'Travel to Germany and job search'
        ],
        icon: MapPin,
        color: 'from-green-500 to-blue-600',
        bgGlow: 'shadow-green-500/25'
      },
      {
        id: 'student-visa',
        name: 'Student Visa',
        category: 'Higher Education',
        type: 'study',
        description: 'For international students pursuing higher education at German universities.',
        processingTime: '6-12 weeks',
        successRate: 85,
        minPoints: null,
        price: '€75',
        eligibility: [
          'Admission to German university',
          'Proof of financial resources',
          'Health insurance coverage',
          'German language proficiency',
          'Academic qualifications'
        ],
        benefits: [
          'Study at top German universities',
          'Work 120 full days per year',
          'Low or no tuition fees',
          'Post-study work opportunities',
          'Path to permanent residence'
        ],
        steps: [
          'Apply to German university',
          'Receive admission letter',
          'Prove financial resources',
          'Apply for student visa',
          'Attend visa interview',
          'Travel to Germany for studies'
        ],
        icon: GraduationCap,
        color: 'from-purple-500 to-red-600',
        bgGlow: 'shadow-purple-500/25'
      }
    ],
    provinces: [
      {
        name: 'Bavaria',
        capital: 'Munich',
        population: '13.1M',
        flag: '🏔️',
        opportunities: 'Automotive, technology, aerospace, tourism'
      },
      {
        name: 'North Rhine-Westphalia',
        capital: 'Düsseldorf',
        population: '17.9M',
        flag: '🏭',
        opportunities: 'Industry, energy, logistics, media'
      },
      {
        name: 'Baden-Württemberg',
        capital: 'Stuttgart',
        population: '11.1M',
        flag: '🚗',
        opportunities: 'Automotive, engineering, IT, research'
      },
      {
        name: 'Berlin',
        capital: 'Berlin',
        population: '3.7M',
        flag: '🏛️',
        opportunities: 'Startups, government, culture, tech'
      }
    ],
    livingCosts: [
      {
        category: 'Housing (1BR)',
        cost: '€600-1,500',
        description: 'Monthly rent varies by city'
      },
      {
        category: 'Groceries',
        cost: '€200-300',
        description: 'Monthly food expenses for one person'
      },
      {
        category: 'Transportation',
        cost: '€70-100',
        description: 'Public transport monthly pass'
      },
      {
        category: 'Utilities',
        cost: '€150-250',
        description: 'Heating, electricity, water, internet'
      }
    ],
    benefits: [
      {
        title: 'Social Security',
        description: 'Comprehensive social security system including healthcare and unemployment benefits.',
        icon: Shield,
        color: 'text-blue-400'
      },
      {
        title: 'Work-Life Balance',
        description: 'Strong labor laws ensuring fair working conditions and generous vacation time.',
        icon: Heart,
        color: 'text-red-400'
      },
      {
        title: 'Innovation Hub',
        description: 'Leading center for engineering, automotive, and renewable energy industries.',
        icon: Lightbulb,
        color: 'text-yellow-400'
      },
      {
        title: 'Central Location',
        description: 'Perfect location in the heart of Europe for travel and business.',
        icon: MapPin,
        color: 'text-green-400'
      },
      {
        title: 'Quality Education',
        description: 'World-class universities with low or no tuition fees.',
        icon: GraduationCap,
        color: 'text-purple-400'
      },
      {
        title: 'Environmental Leader',
        description: 'Pioneer in renewable energy and environmental sustainability.',
        icon: TreePine,
        color: 'text-cyan-400'
      }
    ],
    heroTitle: 'Discover Opportunities in Germany',
    heroSubtitle: 'Experience Europe\'s economic powerhouse with excellent work-life balance, innovation, and quality of life.',
    ctaTitle: 'Ready to Start Your German Adventure?',
    ctaDescription: 'Navigate German immigration requirements with expert guidance and start your European journey today.',
    phoneNumber: '+49-800-VANHSYA',
    backgroundGradient: 'bg-gradient-to-br from-red-900/20 via-neutral-900 to-yellow-800/20',
    primaryColor: 'red',
    secondaryColor: 'yellow'
  },

  newzealand: {
    name: 'New Zealand',
    flag: '🇳🇿',
    flagEmoji: '🥝',
    stats: {
      population: '5.1M',
      gdpPerCapita: '$48,781',
      lifeQuality: '#2 Global',
      languages: ['English', 'Māori'],
      currency: 'NZD',
      timezone: 'UTC+12 to UTC+13',
      capital: 'Wellington',
      immigrantsPerYear: '50,000+',
      averageSalary: '$65,000',
      unemploymentRate: '3.4%',
      costOfLiving: '12% above global avg',
      successRate: '78%'
    },
    immigrationPrograms: [
      {
        id: 'skilled-migrant',
        name: 'Skilled Migrant Category',
        category: 'Points System',
        type: 'work',
        description: 'For skilled workers who want to live and work in New Zealand permanently.',
        processingTime: '6-12 months',
        successRate: 82,
        minPoints: 160,
        price: 'NZD $4,290',
        eligibility: [
          'Age 55 or under',
          'English language proficiency',
          'Good health and character',
          'Skilled employment or job offer',
          'Qualifications recognized in NZ'
        ],
        benefits: [
          'Live and work anywhere in NZ',
          'Include partner and children',
          'Access to public healthcare',
          'Path to NZ citizenship',
          'Travel freely to Australia'
        ],
        steps: [
          'Submit Expression of Interest',
          'Receive Invitation to Apply',
          'Lodge residence application',
          'Medical and police checks',
          'Interview if required',
          'Receive residence visa'
        ],
        icon: Briefcase,
        color: 'from-blue-500 to-green-600',
        bgGlow: 'shadow-blue-500/25',
        popular: true
      },
      {
        id: 'work-to-residence',
        name: 'Work to Residence',
        category: 'Employment Pathway',
        type: 'work',
        description: 'For skilled workers with job offers in areas of skill shortage or growth.',
        processingTime: '4-8 months',
        successRate: 85,
        minPoints: null,
        price: 'NZD $3,310',
        eligibility: [
          'Job offer in eligible occupation',
          'Relevant qualifications and experience',
          'English language requirement',
          'Good health and character',
          'Meet specific category requirements'
        ],
        benefits: [
          'Work visa leading to residence',
          'Bring family members',
          'Path to permanent residence',
          'Access to public services',
          'Work for specific employer initially'
        ],
        steps: [
          'Secure eligible job offer',
          'Apply for work visa',
          'Work in NZ for required period',
          'Apply for residence',
          'Meet residence requirements',
          'Receive permanent residence'
        ],
        icon: Building,
        color: 'from-green-500 to-blue-600',
        bgGlow: 'shadow-green-500/25'
      },
      {
        id: 'student-visa',
        name: 'Student Visa',
        category: 'Education Pathway',
        type: 'study',
        description: 'Study at New Zealand\'s world-class institutions with work rights and post-study opportunities.',
        processingTime: '4-6 weeks',
        successRate: 88,
        minPoints: null,
        price: 'NZD $375',
        eligibility: [
          'Offer of place at approved institution',
          'Evidence of funds for study and living',
          'English language proficiency',
          'Good health and character',
          'Genuine intention to study'
        ],
        benefits: [
          'Study at quality institutions',
          'Work up to 20 hours per week',
          'Post-study work visa eligible',
          'Bring partner and children',
          'Path to residence'
        ],
        steps: [
          'Apply to NZ education provider',
          'Receive offer of place',
          'Apply for student visa',
          'Provide required documents',
          'Attend interview if required',
          'Receive visa and travel to NZ'
        ],
        icon: GraduationCap,
        color: 'from-purple-500 to-pink-600',
        bgGlow: 'shadow-purple-500/25'
      }
    ],
    provinces: [
      {
        name: 'Auckland',
        capital: 'Auckland',
        population: '1.7M',
        flag: '🌆',
        opportunities: 'Finance, tech, tourism, education'
      },
      {
        name: 'Canterbury',
        capital: 'Christchurch',
        population: '650K',
        flag: '🏔️',
        opportunities: 'Agriculture, manufacturing, tourism'
      },
      {
        name: 'Wellington',
        capital: 'Wellington',
        population: '540K',
        flag: '🏛️',
        opportunities: 'Government, film, tech, creative industries'
      },
      {
        name: 'Otago',
        capital: 'Dunedin',
        population: '240K',
        flag: '🍷',
        opportunities: 'Education, tourism, wine, agriculture'
      }
    ],
    livingCosts: [
      {
        category: 'Housing (1BR)',
        cost: 'NZD $1,200-2,000',
        description: 'Monthly rent in major cities'
      },
      {
        category: 'Groceries',
        cost: 'NZD $400-600',
        description: 'Monthly food expenses for one person'
      },
      {
        category: 'Transportation',
        cost: 'NZD $150-200',
        description: 'Public transport monthly pass'
      },
      {
        category: 'Utilities',
        cost: 'NZD $200-300',
        description: 'Electricity, gas, water, internet'
      }
    ],
    benefits: [
      {
        title: 'Natural Paradise',
        description: 'Stunning landscapes from mountains to beaches, perfect for outdoor enthusiasts.',
        icon: Mountain,
        color: 'text-green-400'
      },
      {
        title: 'Work-Life Balance',
        description: 'Relaxed lifestyle with emphasis on family time and outdoor activities.',
        icon: Heart,
        color: 'text-red-400'
      },
      {
        title: 'Safety & Security',
        description: 'One of the world\'s safest countries with low crime rates.',
        icon: Shield,
        color: 'text-blue-400'
      },
      {
        title: 'Clean Environment',
        description: 'Pristine environment with commitment to sustainability.',
        icon: TreePine,
        color: 'text-cyan-400'
      },
      {
        title: 'Quality Healthcare',
        description: 'Excellent public healthcare system for residents.',
        icon: Heart,
        color: 'text-purple-400'
      },
      {
        title: 'Adventure Capital',
        description: 'World-renowned for adventure sports and outdoor activities.',
        icon: Mountain,
        color: 'text-yellow-400'
      }
    ],
    heroTitle: 'Live the Kiwi Dream',
    heroSubtitle: 'Experience unparalleled natural beauty, work-life balance, and adventure in the world\'s most liveable country.',
    ctaTitle: 'Ready to Call New Zealand Home?',
    ctaDescription: 'Start your New Zealand immigration journey with expert guidance and personalized support.',
    phoneNumber: '+64-800-VANHSYA',
    backgroundGradient: 'bg-gradient-to-br from-green-900/20 via-neutral-900 to-blue-800/20',
    primaryColor: 'green',
    secondaryColor: 'blue'
  },

  uae: {
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    flagEmoji: '🏜️',
    stats: {
      population: '9.9M',
      gdpPerCapita: '$43,103',
      lifeQuality: '#31 Global',
      languages: ['Arabic', 'English'],
      currency: 'AED',
      timezone: 'UTC+4',
      capital: 'Abu Dhabi',
      immigrantsPerYear: '200,000+',
      averageSalary: '$55,000',
      unemploymentRate: '2.4%',
      costOfLiving: '5% above global avg',
      successRate: '88%'
    },
    immigrationPrograms: [
      {
        id: 'golden-visa',
        name: 'Golden Visa',
        category: 'Long-term Residence',
        type: 'investment',
        description: 'Long-term residence visa for investors, entrepreneurs, and exceptional talents.',
        processingTime: '2-4 weeks',
        successRate: 92,
        minPoints: null,
        price: 'AED 2,000',
        eligibility: [
          'Investment of AED 2M+ in property/business',
          'Exceptional talent in specific fields',
          'Entrepreneurs with innovative projects',
          'Outstanding students and graduates',
          'Specialized doctors and scientists'
        ],
        benefits: [
          '5-10 year renewable visa',
          'No sponsor required',
          'Include family members',
          'Multiple entry visa',
          'Work and study permissions'
        ],
        steps: [
          'Meet eligibility criteria',
          'Prepare required documents',
          'Submit application online',
          'Pay visa fees',
          'Receive approval',
          'Complete Emirates ID process'
        ],
        icon: Star,
        color: 'from-yellow-500 to-orange-600',
        bgGlow: 'shadow-yellow-500/25',
        popular: true
      },
      {
        id: 'employment-visa',
        name: 'Employment Visa',
        category: 'Work Permit',
        type: 'work',
        description: 'For professionals with job offers from UAE employers.',
        processingTime: '2-3 weeks',
        successRate: 85,
        minPoints: null,
        price: 'AED 3,000',
        eligibility: [
          'Job offer from UAE employer',
          'Educational qualifications',
          'Professional experience',
          'Medical fitness certificate',
          'No objection certificate'
        ],
        benefits: [
          'Work in the UAE',
          'Sponsor family members',
          'Access to healthcare',
          'Tax-free income',
          'Career advancement opportunities'
        ],
        steps: [
          'Secure job offer',
          'Employer applies for work permit',
          'Complete medical examination',
          'Submit visa application',
          'Receive entry permit',
          'Complete residence visa process'
        ],
        icon: Briefcase,
        color: 'from-blue-500 to-purple-600',
        bgGlow: 'shadow-blue-500/25'
      },
      {
        id: 'investor-visa',
        name: 'Investor Visa',
        category: 'Business Investment',
        type: 'business',
        description: 'For investors looking to establish or invest in UAE businesses.',
        processingTime: '3-4 weeks',
        successRate: 88,
        minPoints: null,
        price: 'AED 5,000',
        eligibility: [
          'Investment in UAE business',
          'Business plan approval',
          'Minimum capital requirements',
          'Local partner (if required)',
          'Trade license approval'
        ],
        benefits: [
          'Establish business in UAE',
          'Renewable residence visa',
          'Sponsor employees and family',
          'Access to UAE markets',
          'Strategic location advantages'
        ],
        steps: [
          'Develop business plan',
          'Secure initial approvals',
          'Register company',
          'Apply for investor visa',
          'Complete documentation',
          'Receive residence visa'
        ],
        icon: Building,
        color: 'from-green-500 to-teal-600',
        bgGlow: 'shadow-green-500/25'
      }
    ],
    provinces: [
      {
        name: 'Dubai',
        capital: 'Dubai',
        population: '3.4M',
        flag: '🏙️',
        opportunities: 'Finance, tourism, trade, real estate'
      },
      {
        name: 'Abu Dhabi',
        capital: 'Abu Dhabi',
        population: '1.5M',
        flag: '🏛️',
        opportunities: 'Oil & gas, government, culture, finance'
      },
      {
        name: 'Sharjah',
        capital: 'Sharjah',
        population: '1.4M',
        flag: '🎨',
        opportunities: 'Manufacturing, culture, education'
      },
      {
        name: 'Ajman',
        capital: 'Ajman',
        population: '540K',
        flag: '🏖️',
        opportunities: 'Manufacturing, real estate, tourism'
      }
    ],
    livingCosts: [
      {
        category: 'Housing (1BR)',
        cost: 'AED 3,000-8,000',
        description: 'Monthly rent varies by emirate'
      },
      {
        category: 'Groceries',
        cost: 'AED 800-1,200',
        description: 'Monthly food expenses for one person'
      },
      {
        category: 'Transportation',
        cost: 'AED 300-500',
        description: 'Car lease or public transport'
      },
      {
        category: 'Utilities',
        cost: 'AED 200-400',
        description: 'Electricity, water, internet'
      }
    ],
    benefits: [
      {
        title: 'Tax-Free Income',
        description: 'No personal income tax on salaries and wages.',
        icon: DollarSign,
        color: 'text-green-400'
      },
      {
        title: 'Strategic Location',
        description: 'Gateway between East and West with excellent connectivity.',
        icon: Globe,
        color: 'text-blue-400'
      },
      {
        title: 'Modern Infrastructure',
        description: 'World-class infrastructure and smart city initiatives.',
        icon: Building,
        color: 'text-purple-400'
      },
      {
        title: 'Cultural Diversity',
        description: 'Multicultural society with people from 200+ nationalities.',
        icon: Star,
        color: 'text-yellow-400'
      },
      {
        title: 'Business Hub',
        description: 'Major business and financial center in the Middle East.',
        icon: TrendingUp,
        color: 'text-cyan-400'
      },
      {
        title: 'Luxury Lifestyle',
        description: 'High standard of living with world-class amenities.',
        icon: Award,
        color: 'text-red-400'
      }
    ],
    heroTitle: 'Discover Opportunities in the UAE',
    heroSubtitle: 'Experience tax-free living, world-class infrastructure, and unlimited opportunities in the heart of the Middle East.',
    ctaTitle: 'Ready to Start Your UAE Journey?',
    ctaDescription: 'Navigate UAE visa requirements with expert guidance and unlock your potential in this dynamic nation.',
    phoneNumber: '+971-800-VANHSYA',
    backgroundGradient: 'bg-gradient-to-br from-red-900/20 via-neutral-900 to-yellow-800/20',
    primaryColor: 'red',
    secondaryColor: 'yellow'
  },

  singapore: {
    name: 'Singapore',
    flag: '🇸🇬',
    flagEmoji: '🦁',
    stats: {
      population: '5.9M',
      gdpPerCapita: '$72,794',
      lifeQuality: '#25 Global',
      languages: ['English', 'Mandarin', 'Malay', 'Tamil'],
      currency: 'SGD',
      timezone: 'UTC+8',
      capital: 'Singapore',
      immigrantsPerYear: '30,000+',
      averageSalary: '$70,000',
      unemploymentRate: '2.1%',
      costOfLiving: '30% above global avg',
      successRate: '75%'
    },
    immigrationPrograms: [
      {
        id: 'employment-pass',
        name: 'Employment Pass',
        category: 'Professional Work',
        type: 'work',
        description: 'For foreign professionals, managers, and executives working in Singapore.',
        processingTime: '3-8 weeks',
        successRate: 82,
        minPoints: null,
        price: 'SGD $225',
        eligibility: [
          'Job offer from Singapore employer',
          'University degree or equivalent',
          'Minimum salary SGD $5,000',
          'Relevant work experience',
          'Good educational credentials'
        ],
        benefits: [
          'Work in Singapore',
          'Bring dependents',
          'Apply for permanent residence',
          'Multiple entry visa',
          'Access to quality healthcare'
        ],
        steps: [
          'Secure job offer',
          'Employer applies online',
          'Submit required documents',
          'Wait for processing',
          'Receive approval',
          'Complete formalities in Singapore'
        ],
        icon: Briefcase,
        color: 'from-red-500 to-pink-600',
        bgGlow: 'shadow-red-500/25',
        popular: true
      },
      {
        id: 'tech-pass',
        name: 'Tech.Pass',
        category: 'Technology Talent',
        type: 'work',
        description: 'For established tech entrepreneurs and leaders to work in Singapore\'s tech ecosystem.',
        processingTime: '4-6 weeks',
        successRate: 65,
        minPoints: null,
        price: 'SGD $225',
        eligibility: [
          'Senior tech role experience',
          'Minimum salary SGD $25,000',
          'Track record in tech companies',
          'Leadership or entrepreneurial experience',
          'Contribution to tech ecosystem'
        ],
        benefits: [
          'Work for multiple employers',
          'Start own business',
          'Bring family members',
          'Access to tech ecosystem',
          'Path to permanent residence'
        ],
        steps: [
          'Meet eligibility criteria',
          'Prepare application documents',
          'Submit online application',
          'Attend interview if required',
          'Receive approval',
          'Activate pass in Singapore'
        ],
        icon: Zap,
        color: 'from-blue-500 to-purple-600',
        bgGlow: 'shadow-blue-500/25'
      },
      {
        id: 'student-pass',
        name: 'Student Pass',
        category: 'Education',
        type: 'study',
        description: 'For international students pursuing full-time studies at Singapore institutions.',
        processingTime: '2-4 weeks',
        successRate: 88,
        minPoints: null,
        price: 'SGD $90',
        eligibility: [
          'Acceptance at approved institution',
          'Sufficient funds for studies',
          'Good academic record',
          'English proficiency',
          'Medical examination'
        ],
        benefits: [
          'Study at top institutions',
          'Work part-time (with approval)',
          'Access to quality education',
          'Multicultural environment',
          'Post-study work opportunities'
        ],
        steps: [
          'Apply to Singapore institution',
          'Receive acceptance letter',
          'Submit student pass application',
          'Complete medical examination',
          'Receive approval',
          'Complete arrival procedures'
        ],
        icon: GraduationCap,
        color: 'from-green-500 to-teal-600',
        bgGlow: 'shadow-green-500/25'
      }
    ],
    provinces: [
      {
        name: 'Central Region',
        capital: 'Singapore',
        population: '1.0M',
        flag: '🏙️',
        opportunities: 'Finance, government, tourism'
      },
      {
        name: 'East Region',
        capital: 'Tampines',
        population: '1.4M',
        flag: '🏘️',
        opportunities: 'Residential, aviation, logistics'
      },
      {
        name: 'North Region',
        capital: 'Woodlands',
        population: '1.1M',
        flag: '🌳',
        opportunities: 'Manufacturing, technology'
      },
      {
        name: 'West Region',
        capital: 'Jurong East',
        population: '1.0M',
        flag: '🏭',
        opportunities: 'Manufacturing, petrochemicals'
      },
      {
        name: 'South Region',
        capital: 'Harbourfront',
        population: '1.4M',
        flag: '🚢',
        opportunities: 'Shipping, tourism, business'
      }
    ],
    livingCosts: [
      {
        category: 'Housing (1BR)',
        cost: 'SGD $2,500-4,500',
        description: 'Monthly rent in central areas'
      },
      {
        category: 'Groceries',
        cost: 'SGD $400-600',
        description: 'Monthly food expenses for one person'
      },
      {
        category: 'Transportation',
        cost: 'SGD $120-150',
        description: 'Public transport monthly pass'
      },
      {
        category: 'Utilities',
        cost: 'SGD $150-250',
        description: 'Electricity, water, internet'
      }
    ],
    benefits: [
      {
        title: 'Strategic Location',
        description: 'Gateway to Asia with excellent connectivity and business opportunities.',
        icon: Globe,
        color: 'text-blue-400'
      },
      {
        title: 'Economic Hub',
        description: 'Major financial and business center in Southeast Asia.',
        icon: TrendingUp,
        color: 'text-green-400'
      },
      {
        title: 'Multicultural Society',
        description: 'Harmonious blend of cultures with four official languages.',
        icon: Star,
        color: 'text-purple-400'
      },
      {
        title: 'Safety & Security',
        description: 'One of the safest countries in the world with low crime rates.',
        icon: Shield,
        color: 'text-cyan-400'
      },
      {
        title: 'Quality Healthcare',
        description: 'World-class healthcare system with excellent medical facilities.',
        icon: Heart,
        color: 'text-red-400'
      },
      {
        title: 'Education Excellence',
        description: 'Top-ranked education system and world-class universities.',
        icon: GraduationCap,
        color: 'text-yellow-400'
      }
    ],
    heroTitle: 'Your Gateway to Asia',
    heroSubtitle: 'Experience world-class living, business opportunities, and cultural diversity in Asia\'s most dynamic city-state.',
    ctaTitle: 'Ready to Make Singapore Home?',
    ctaDescription: 'Navigate Singapore\'s immigration system with expert guidance and start your Asian adventure today.',
    phoneNumber: '+65-800-VANHSYA',
    backgroundGradient: 'bg-gradient-to-br from-red-900/20 via-neutral-900 to-white/10',
    primaryColor: 'red',
    secondaryColor: 'white'
  }
};