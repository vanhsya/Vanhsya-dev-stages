export interface CountryData {
  name: string;
  slug: string;
  capital: string;
  population: string;
  language: string;
  currency: string;
  timezone: string;
  flag: string;
  description: string;
  immigrationInfo: {
    title: string;
    description: string;
    visaTypes: Array<{
      type: string;
      description: string;
      requirements: string[];
      processingTime: string;
      cost: string;
    }>;
  };
  livingInfo: {
    costOfLiving: string;
    healthcare: string;
    education: string;
    housing: string;
    transportation: string;
  };
  cultureInfo: {
    climate: string;
    cuisine: string;
    traditions: string[];
    festivals: string[];
  };
}

export const countriesData: CountryData[] = [
  {
    name: "Australia",
    slug: "australia",
    capital: "Canberra",
    population: "25.7 million",
    language: "English",
    currency: "Australian Dollar (AUD)",
    timezone: "Multiple timezones (UTC+8 to UTC+11)",
    flag: "🇦🇺",
    description: "Australia offers world-class education, excellent healthcare, and diverse career opportunities with a high quality of life.",
    immigrationInfo: {
      title: "Australian Immigration Pathways",
      description: "Australia provides various visa options for skilled workers, students, and families looking to migrate.",
      visaTypes: [
        {
          type: "Skilled Independent Visa (Subclass 189)",
          description: "For skilled workers who are not sponsored by an employer, state, or family member",
          requirements: ["Age under 45", "Skills assessment", "English proficiency", "Points test (65+ points)"],
          processingTime: "8-12 months",
          cost: "AUD 4,240"
        },
        {
          type: "Student Visa (Subclass 500)",
          description: "For international students enrolled in Australian educational institutions",
          requirements: ["Enrollment in CRICOS-registered course", "Financial capacity", "English proficiency", "Health insurance"],
          processingTime: "4-6 weeks",
          cost: "AUD 650"
        },
        {
          type: "Partner Visa (Subclass 820/801)",
          description: "For partners of Australian citizens or permanent residents",
          requirements: ["Genuine relationship proof", "Health and character checks", "Financial requirements"],
          processingTime: "24-30 months",
          cost: "AUD 7,850"
        }
      ]
    },
    livingInfo: {
      costOfLiving: "AUD 2,500-4,000 per month for a single person",
      healthcare: "Medicare provides universal healthcare for citizens and permanent residents",
      education: "World-class universities and public education system",
      housing: "Varies by city: Sydney/Melbourne expensive, regional areas more affordable",
      transportation: "Excellent public transport in major cities, car needed in regional areas"
    },
    cultureInfo: {
      climate: "Varies from tropical in north to temperate in south",
      cuisine: "Multicultural cuisine with Asian, European, and indigenous influences",
      traditions: ["Anzac Day", "Australia Day", "Melbourne Cup", "Christmas BBQs"],
      festivals: ["Sydney Festival", "Melbourne International Comedy Festival", "Vivid Sydney", "Adelaide Fringe"]
    }
  },
  {
    name: "Canada",
    slug: "canada",
    capital: "Ottawa",
    population: "38.2 million",
    language: "English, French",
    currency: "Canadian Dollar (CAD)",
    timezone: "Multiple timezones (UTC-3.5 to UTC-8)",
    flag: "🇨🇦",
    description: "Canada is known for its welcoming immigration policies, excellent quality of life, and diverse multicultural society.",
    immigrationInfo: {
      title: "Canadian Immigration Programs",
      description: "Canada offers multiple pathways for skilled workers, families, and refugees to obtain permanent residence.",
      visaTypes: [
        {
          type: "Express Entry - Federal Skilled Worker",
          description: "Points-based system for skilled workers with Canadian work experience or education",
          requirements: ["Language proficiency (English/French)", "Educational credential assessment", "Work experience", "Age and adaptability factors"],
          processingTime: "6-12 months",
          cost: "CAD 1,365"
        },
        {
          type: "Provincial Nominee Program (PNP)",
          description: "Each province nominates immigrants based on local labor market needs",
          requirements: ["Meet provincial criteria", "Job offer (varies by province)", "Intention to live in province"],
          processingTime: "12-24 months",
          cost: "CAD 1,500-2,000"
        },
        {
          type: "Family Sponsorship",
          description: "Canadian citizens and permanent residents can sponsor family members",
          requirements: ["Sponsor must meet income requirements", "Genuine relationship proof", "Medical and security checks"],
          processingTime: "12-24 months",
          cost: "CAD 1,050"
        }
      ]
    },
    livingInfo: {
      costOfLiving: "CAD 2,000-3,500 per month for a single person",
      healthcare: "Universal healthcare system (OHIP, MSP, etc. by province)",
      education: "High-quality public education and world-renowned universities",
      housing: "Expensive in Toronto/Vancouver, affordable in smaller cities",
      transportation: "Good public transit in major cities, car needed in rural areas"
    },
    cultureInfo: {
      climate: "Varies from arctic to temperate, cold winters in most regions",
      cuisine: "Multicultural with strong French, British, and indigenous influences",
      traditions: ["Canada Day", "Thanksgiving", "Remembrance Day", "Victoria Day"],
      festivals: ["Toronto International Film Festival", "Montreal Jazz Festival", "Calgary Stampede", "Winterlude"]
    }
  },
  {
    name: "Germany",
    slug: "germany",
    capital: "Berlin",
    population: "83.2 million",
    language: "German",
    currency: "Euro (EUR)",
    timezone: "Central European Time (UTC+1)",
    flag: "🇩🇪",
    description: "Germany offers excellent education, strong economy, and high quality of life with a rich cultural heritage.",
    immigrationInfo: {
      title: "German Immigration Options",
      description: "Germany provides various visa options for skilled workers, students, and families, including the Blue Card for highly skilled professionals.",
      visaTypes: [
        {
          type: "EU Blue Card",
          description: "For highly skilled professionals with a university degree and job offer",
          requirements: ["University degree", "Job offer with minimum salary (€58,400)", "Health insurance"],
          processingTime: "4-8 weeks",
          cost: "EUR 140"
        },
        {
          type: "Job Seeker Visa",
          description: "For qualified professionals seeking employment in Germany",
          requirements: ["Recognized university degree", "Sufficient funds", "Health insurance"],
          processingTime: "6-12 weeks",
          cost: "EUR 75"
        },
        {
          type: "Student Visa",
          description: "For international students admitted to German universities",
          requirements: ["University admission", "Blocked account (€11,208)", "Health insurance", "Language proficiency"],
          processingTime: "6-12 weeks",
          cost: "EUR 75"
        }
      ]
    },
    livingInfo: {
      costOfLiving: "EUR 800-1,500 per month for a single person",
      healthcare: "Statutory health insurance system with excellent coverage",
      education: "Free public education and world-class universities",
      housing: "Reasonable compared to other major European cities",
      transportation: "Excellent public transport system nationwide"
    },
    cultureInfo: {
      climate: "Temperate climate with four distinct seasons",
      cuisine: "Traditional German cuisine with regional specialties",
      traditions: ["Oktoberfest", "Christmas markets", "Karneval", "Easter celebrations"],
      festivals: ["Berlin International Film Festival", "Bayreuth Festival", "Rhine in Flames", "Wurstmarkt"]
    }
  },
  {
    name: "New Zealand",
    slug: "new-zealand",
    capital: "Wellington",
    population: "5.1 million",
    language: "English, Māori, New Zealand Sign Language",
    currency: "New Zealand Dollar (NZD)",
    timezone: "Multiple timezones (UTC+12 to UTC+13)",
    flag: "🇳🇿",
    description: "New Zealand offers stunning natural beauty, friendly people, and excellent work-life balance with strong immigration opportunities.",
    immigrationInfo: {
      title: "New Zealand Immigration Pathways",
      description: "New Zealand provides skilled migrant, work, and family categories for immigration with a points-based system.",
      visaTypes: [
        {
          type: "Skilled Migrant Category",
          description: "Points-based residence visa for skilled workers",
          requirements: ["Age under 55", "Skills and qualifications", "Work experience", "English proficiency", "160+ points"],
          processingTime: "8-18 months",
          cost: "NZD 2,710"
        },
        {
          type: "Essential Skills Work Visa",
          description: "For workers with job offers in skill shortage areas",
          requirements: ["Job offer", "Relevant qualifications/experience", "Employer accreditation (if required)"],
          processingTime: "2-6 months",
          cost: "NZD 635"
        },
        {
          type: "Partner of a New Zealander Visa",
          description: "For partners of New Zealand citizens or residents",
          requirements: ["Genuine relationship proof", "Living together requirements", "Health and character checks"],
          processingTime: "12-18 months",
          cost: "NZD 1,850"
        }
      ]
    },
    livingInfo: {
      costOfLiving: "NZD 2,000-3,500 per month for a single person",
      healthcare: "Public healthcare system with additional private options",
      education: "High-quality education system with world-class universities",
      housing: "Expensive in Auckland, more affordable in other cities",
      transportation: "Good public transport in major cities, car common in rural areas"
    },
    cultureInfo: {
      climate: "Temperate maritime climate, mild temperatures year-round",
      cuisine: "Fresh seafood, lamb, and fusion cuisine with Māori influences",
      traditions: ["Waitangi Day", "ANZAC Day", "Matariki", "Christmas BBQs"],
      festivals: ["New Zealand Festival", "Wellington Jazz Festival", "Auckland Arts Festival", "Queenstown Winter Festival"]
    }
  }
];

export const getCountryBySlug = (slug: string): CountryData | undefined => {
  return countriesData.find(country => country.slug === slug);
};

export const getAllCountries = (): CountryData[] => {
  return countriesData;
};

export const countryData = {
  'australia': {
    name: 'Australia',
    flag: '🇦🇺',
    description: 'Australia offers world-class education and diverse opportunities.',
    capital: 'Canberra',
    population: '25.7 million',
    language: 'English',
    currency: 'AUD',
    heroGradient: 'from-blue-900 via-indigo-900 to-purple-900',
    primaryColor: 'blue',
    immigrationTarget: '200,000+',
    successRate: '85%',
    averageProcessing: '6-12 months',
    programs: [],
    benefits: [],
    whyChoose: [],
    stats: []
  },
  'canada': {
    name: 'Canada',
    flag: '🇨🇦',
    description: 'Canada is known for welcoming immigration policies.',
    capital: 'Ottawa',
    population: '38.2 million',
    language: 'English, French',
    currency: 'CAD',
    heroGradient: 'from-blue-900 via-indigo-900 to-purple-900',
    primaryColor: 'red',
    immigrationTarget: '400,000+',
    successRate: '89%',
    averageProcessing: '6-12 months',
    programs: [],
    benefits: [],
    whyChoose: [],
    stats: []
  },
  'germany': {
    name: 'Germany',
    flag: '🇩🇪',
    description: 'Germany offers excellent education and strong economy.',
    capital: 'Berlin',
    population: '83.2 million',
    language: 'German',
    currency: 'EUR',
    heroGradient: 'from-blue-900 via-indigo-900 to-purple-900',
    primaryColor: 'yellow',
    immigrationTarget: '100,000+',
    successRate: '82%',
    averageProcessing: '4-12 months',
    programs: [],
    benefits: [],
    whyChoose: [],
    stats: []
  },
  'new-zealand': {
    name: 'New Zealand',
    flag: '🇳🇿',
    description: 'New Zealand offers stunning natural beauty and strong immigration opportunities.',
    capital: 'Wellington',
    population: '5.1 million',
    language: 'English, Māori',
    currency: 'NZD',
    heroGradient: 'from-blue-900 via-indigo-900 to-purple-900',
    primaryColor: 'emerald',
    immigrationTarget: '50,000+',
    successRate: '87%',
    averageProcessing: '8-18 months',
    programs: [],
    benefits: [],
    whyChoose: [],
    stats: []
  },
  'newzealand': {
    name: 'New Zealand',
    flag: '🇳🇿',
    description: 'New Zealand offers stunning natural beauty and strong immigration opportunities.',
    capital: 'Wellington',
    population: '5.1 million',
    language: 'English, Māori',
    currency: 'NZD',
    heroGradient: 'from-blue-900 via-indigo-900 to-purple-900',
    primaryColor: 'emerald',
    immigrationTarget: '50,000+',
    successRate: '87%',
    averageProcessing: '8-18 months',
    programs: [],
    benefits: [],
    whyChoose: [],
    stats: []
  },
  'singapore': {
    name: 'Singapore',
    flag: '🇸🇬',
    description: 'Singapore offers dynamic job market and high quality of life.',
    capital: 'Singapore',
    population: '5.9 million',
    language: 'English, Mandarin, Malay, Tamil',
    currency: 'SGD',
    heroGradient: 'from-blue-900 via-indigo-900 to-purple-900',
    primaryColor: 'purple',
    immigrationTarget: 'N/A',
    successRate: '80%',
    averageProcessing: '1-6 months',
    programs: [],
    benefits: [],
    whyChoose: [],
    stats: []
  }
};
