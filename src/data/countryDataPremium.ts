import { CountryData } from './countryData';

export interface PremiumCountryData extends CountryData {
  premiumFeatures: {
    aiAssessment: {
      available: boolean;
      features: string[];
    };
    expertConsultation: {
      available: boolean;
      consultationTypes: string[];
      pricing: {
        initial: string;
        followUp: string;
      };
    };
    documentReview: {
      available: boolean;
      services: string[];
      turnaroundTime: string;
    };
    priorityProcessing: {
      available: boolean;
      benefits: string[];
    };
    exclusiveContent: {
      available: boolean;
      contentTypes: string[];
    };
  };
  successStories: Array<{
    name: string;
    nationality: string;
    visaType: string;
    processingTime: string;
    testimonial: string;
    rating: number;
  }>;
  expertTips: Array<{
    category: string;
    tips: string[];
  }>;
  resources: {
    documents: Array<{
      name: string;
      type: string;
      size: string;
      downloadUrl: string;
    }>;
    videos: Array<{
      title: string;
      duration: string;
      thumbnail: string;
      url: string;
    }>;
    checklists: Array<{
      name: string;
      items: string[];
    }>;
  };
}

export const premiumCountriesData: PremiumCountryData[] = [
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
    },
    premiumFeatures: {
      aiAssessment: {
        available: true,
        features: [
          "Comprehensive eligibility assessment",
          "Points calculation for skilled visas",
          "Document checklist generation",
          "Timeline estimation",
          "Success probability analysis"
        ]
      },
      expertConsultation: {
        available: true,
        consultationTypes: [
          "Initial assessment consultation",
          "Document review consultation",
          "Application strategy session",
          "Interview preparation",
          "Post-arrival settlement guidance"
        ],
        pricing: {
          initial: "AUD 150",
          followUp: "AUD 75"
        }
      },
      documentReview: {
        available: true,
        services: [
          "Complete application review",
          "Document verification",
          "Translation services",
          "Form filling assistance",
          "Quality assurance check"
        ],
        turnaroundTime: "48-72 hours"
      },
      priorityProcessing: {
        available: true,
        benefits: [
          "Priority queue access",
          "Dedicated case manager",
          "Faster response times",
          "Expedited document processing",
          "Premium support channel"
        ]
      },
      exclusiveContent: {
        available: true,
        contentTypes: [
          "Detailed visa guides",
          "Sample application forms",
          "Interview question banks",
          "Settlement checklists",
          "Job search resources"
        ]
      }
    },
    successStories: [
      {
        name: "Sarah Chen",
        nationality: "Chinese",
        visaType: "Skilled Independent Visa (189)",
        processingTime: "10 months",
        testimonial: "The AI assessment helped me identify the best visa pathway. Expert consultation made the process smooth and stress-free.",
        rating: 5
      },
      {
        name: "Raj Patel",
        nationality: "Indian",
        visaType: "Student Visa (500)",
        processingTime: "5 weeks",
        testimonial: "Document review service was exceptional. They caught errors I would have missed and helped me submit a perfect application.",
        rating: 5
      },
      {
        name: "Emma Thompson",
        nationality: "British",
        visaType: "Partner Visa (820)",
        processingTime: "22 months",
        testimonial: "The expert guidance through the complex partner visa process was invaluable. Worth every penny for the peace of mind.",
        rating: 5
      }
    ],
    expertTips: [
      {
        category: "Application Strategy",
        tips: [
          "Start your skills assessment early - it can take 3-6 months",
          "Ensure your English test scores are valid (usually 3 years)",
          "Keep detailed records of all work experience and references",
          "Consider state nomination for additional points",
          "Prepare all documents in advance to avoid delays"
        ]
      },
      {
        category: "Common Mistakes",
        tips: [
          "Don't underestimate the points test - aim for 70+ points",
          "Never submit incomplete or inaccurate information",
          "Don't wait until the last minute to gather documents",
          "Avoid using unregistered migration agents",
          "Don't ignore health and character requirements"
        ]
      },
      {
        category: "Settlement Preparation",
        tips: [
          "Research your target city thoroughly before arrival",
          "Set up an Australian bank account from overseas",
          "Arrange temporary accommodation for your first few weeks",
          "Apply for a Tax File Number immediately upon arrival",
          "Register with Medicare as soon as you're eligible"
        ]
      }
    ],
    resources: {
      documents: [
        {
          name: "Australia Visa Application Guide",
          type: "PDF",
          size: "2.5 MB",
          downloadUrl: "/downloads/australia-visa-guide.pdf"
        },
        {
          name: "Skills Assessment Checklist",
          type: "PDF",
          size: "1.2 MB",
          downloadUrl: "/downloads/skills-assessment-checklist.pdf"
        },
        {
          name: "Document Translation Templates",
          type: "DOCX",
          size: "850 KB",
          downloadUrl: "/downloads/translation-templates.docx"
        }
      ],
      videos: [
        {
          title: "Australian Immigration Process Explained",
          duration: "15:30",
          thumbnail: "/images/video-thumbnails/oz-immigration.jpg",
          url: "/videos/australia-immigration-process.mp4"
        },
        {
          title: "Points Test Deep Dive",
          duration: "22:15",
          thumbnail: "/images/video-thumbnails/points-test.jpg",
          url: "/videos/points-test-explained.mp4"
        },
        {
          title: "Settlement Success Stories",
          duration: "18:45",
          thumbnail: "/images/video-thumbnails/success-stories.jpg",
          url: "/videos/settlement-stories.mp4"
        }
      ],
      checklists: [
        {
          name: "Pre-Departure Checklist",
          items: [
            "Valid passport (6+ months remaining)",
            "Visa grant notice",
            "Flight bookings",
            "Accommodation arrangements",
            "Bank account setup",
            "Tax File Number application",
            "Medicare registration",
            "Driver's license conversion research",
            "Job search preparation",
            "Emergency contacts list"
          ]
        },
        {
          name: "Document Preparation Checklist",
          items: [
            "Birth certificate (certified copy)",
            "Educational transcripts and certificates",
            "Work experience references",
            "English test results",
            "Police clearance certificates",
            "Medical examination results",
            "Financial statements",
            "Marriage certificate (if applicable)",
            "Children's documents (if applicable)",
            "Translation of non-English documents"
          ]
        }
      ]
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
    },
    premiumFeatures: {
      aiAssessment: {
        available: true,
        features: [
          "Comprehensive CRS score calculation",
          "Provincial program matching",
          "Document checklist generation",
          "Timeline estimation",
          "Success probability analysis"
        ]
      },
      expertConsultation: {
        available: true,
        consultationTypes: [
          "Express Entry strategy session",
          "Provincial program consultation",
          "Document review consultation",
          "Interview preparation",
          "Settlement planning session"
        ],
        pricing: {
          initial: "CAD 120",
          followUp: "CAD 60"
        }
      },
      documentReview: {
        available: true,
        services: [
          "Complete application review",
          "Document verification",
          "Translation services",
          "Form filling assistance",
          "Quality assurance check"
        ],
        turnaroundTime: "48-72 hours"
      },
      priorityProcessing: {
        available: true,
        benefits: [
          "Priority queue access",
          "Dedicated case manager",
          "Faster response times",
          "Expedited document processing",
          "Premium support channel"
        ]
      },
      exclusiveContent: {
        available: true,
        contentTypes: [
          "Provincial program guides",
          "Express Entry tips",
          "Sample application forms",
          "Interview question banks",
          "Settlement checklists"
        ]
      }
    },
    successStories: [
      {
        name: "Ahmed Hassan",
        nationality: "Egyptian",
        visaType: "Express Entry - FSW",
        processingTime: "8 months",
        testimonial: "The AI assessment accurately predicted my CRS score and helped me improve it. The expert consultation was crucial for my successful application.",
        rating: 5
      },
      {
        name: "Maria Rodriguez",
        nationality: "Mexican",
        visaType: "Provincial Nominee Program",
        processingTime: "18 months",
        testimonial: "Document review service saved me from potential rejection. They identified missing documents and helped me prepare a complete application.",
        rating: 5
      },
      {
        name: "James Wilson",
        nationality: "British",
        visaType: "Family Sponsorship",
        processingTime: "15 months",
        testimonial: "Expert guidance through the complex sponsorship process was worth every dollar. Professional and thorough service.",
        rating: 5
      }
    ],
    expertTips: [
      {
        category: "Express Entry Strategy",
        tips: [
          "Aim for CRS score 470+ for competitive chances",
          "Improve language scores - CLB 9+ makes a big difference",
          "Get Canadian education or work experience if possible",
          "Consider provincial nomination for 600 extra points",
          "Keep your Express Entry profile updated"
        ]
      },
      {
        category: "Application Preparation",
        tips: [
          "Start gathering documents 6 months before applying",
          "Get police certificates from all countries lived in",
          "Ensure medical exams are done by panel physicians",
          "Keep copies of everything submitted",
          "Track your application status regularly"
        ]
      },
      {
        category: "Settlement Success",
        tips: [
          "Research your province/city thoroughly",
          "Connect with settlement services before arrival",
          "Apply for health card immediately upon arrival",
          "Open a Canadian bank account from overseas",
          "Start job searching before you arrive"
        ]
      }
    ],
    resources: {
      documents: [
        {
          name: "Canada Immigration Guide",
          type: "PDF",
          size: "3.1 MB",
          downloadUrl: "/downloads/canada-immigration-guide.pdf"
        },
        {
          name: "Express Entry Calculator",
          type: "Excel",
          size: "450 KB",
          downloadUrl: "/downloads/crs-calculator.xlsx"
        },
        {
          name: "Provincial Program Comparison",
          type: "PDF",
          size: "1.8 MB",
          downloadUrl: "/downloads/pnp-comparison.pdf"
        }
      ],
      videos: [
        {
          title: "Express Entry Process Explained",
          duration: "18:45",
          thumbnail: "/images/video-thumbnails/ee-process.jpg",
          url: "/videos/express-entry-process.mp4"
        },
        {
          title: "Provincial Nominee Programs Deep Dive",
          duration: "25:30",
          thumbnail: "/images/video-thumbnails/pnp-deep-dive.jpg",
          url: "/videos/pnp-deep-dive.mp4"
        },
        {
          title: "Settlement in Canada Success Stories",
          duration: "20:15",
          thumbnail: "/images/video-thumbnails/canada-settlement.jpg",
          url: "/videos/canada-settlement-stories.mp4"
        }
      ],
      checklists: [
        {
          name: "Pre-Arrival Checklist",
          items: [
            "Valid passport (6+ months)",
            "COPR (Confirmation of Permanent Residence)",
            "Flight bookings",
            "Quarantine planning (if required)",
            "Accommodation arrangements",
            "Bank account setup",
            "SIN (Social Insurance Number) application",
            "Health card application",
            "Driver's license conversion research",
            "Weather-appropriate clothing"
          ]
        },
        {
          name: "Document Collection Checklist",
          items: [
            "Educational Credential Assessment",
            "Language test results",
            "Work experience letters",
            "Police certificates",
            "Medical examination results",
            "Proof of funds",
            "Identity documents",
            "Marriage certificate (if applicable)",
            "Children's birth certificates (if applicable)",
            "Digital photos meeting specifications"
          ]
        }
      ]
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
    },
    premiumFeatures: {
      aiAssessment: {
        available: true,
        features: [
          "Blue Card eligibility assessment",
          "Salary requirement verification",
          "Document checklist generation",
          "Timeline estimation",
          "Success probability analysis"
        ]
      },
      expertConsultation: {
        available: true,
        consultationTypes: [
          "Blue Card strategy consultation",
          "Job search guidance",
          "Document review consultation",
          "Interview preparation",
          "Settlement planning session"
        ],
        pricing: {
          initial: "EUR 100",
          followUp: "EUR 50"
        }
      },
      documentReview: {
        available: true,
        services: [
          "Complete application review",
          "Document verification",
          "Translation services",
          "Form filling assistance",
          "Quality assurance check"
        ],
        turnaroundTime: "48-72 hours"
      },
      priorityProcessing: {
        available: true,
        benefits: [
          "Priority queue access",
          "Dedicated case manager",
          "Faster response times",
          "Expedited document processing",
          "Premium support channel"
        ]
      },
      exclusiveContent: {
        available: true,
        contentTypes: [
          "Blue Card application guide",
          "Job search strategies",
          "Sample application forms",
          "Interview preparation guides",
          "Settlement resources"
        ]
      }
    },
    successStories: [
      {
        name: "Ana Silva",
        nationality: "Brazilian",
        visaType: "EU Blue Card",
        processingTime: "6 weeks",
        testimonial: "The AI assessment confirmed my Blue Card eligibility and the expert consultation helped me negotiate the right salary. Excellent service!",
        rating: 5
      },
      {
        name: "David Kim",
        nationality: "South Korean",
        visaType: "Job Seeker Visa",
        processingTime: "8 weeks",
        testimonial: "Document review service was thorough and professional. They helped me prepare a strong application that got approved quickly.",
        rating: 5
      },
      {
        name: "Lisa Mueller",
        nationality: "American",
        visaType: "Student Visa",
        processingTime: "10 weeks",
        testimonial: "Expert guidance on the blocked account and health insurance requirements was invaluable. Made the process much easier.",
        rating: 5
      }
    ],
    expertTips: [
      {
        category: "Blue Card Success",
        tips: [
          "Ensure your salary meets the minimum threshold (€58,400 in 2024)",
          "Get your university degree recognized early",
          "Start job searching before you arrive in Germany",
          "Learn basic German for daily life integration",
          "Consider cities with lower cost of living initially"
        ]
      },
      {
        category: "Application Preparation",
        tips: [
          "Book embassy appointments well in advance",
          "Prepare all documents with certified translations",
          "Show proof of health insurance coverage",
          "Demonstrate sufficient funds for job seeker visa",
          "Research your target city and housing options"
        ]
      },
      {
        category: "Settlement Integration",
        tips: [
          "Register your address within 2 weeks of arrival",
          "Apply for residence permit immediately",
          "Open a German bank account",
          "Get statutory health insurance",
          "Start German language courses early"
        ]
      }
    ],
    resources: {
      documents: [
        {
          name: "Germany Immigration Guide",
          type: "PDF",
          size: "2.8 MB",
          downloadUrl: "/downloads/germany-immigration-guide.pdf"
        },
        {
          name: "Blue Card Application Checklist",
          type: "PDF",
          size: "1.1 MB",
          downloadUrl: "/downloads/blue-card-checklist.pdf"
        },
        {
          name: "Document Translation Guide",
          type: "PDF",
          size: "650 KB",
          downloadUrl: "/downloads/translation-guide.pdf"
        }
      ],
      videos: [
        {
          title: "EU Blue Card Process Explained",
          duration: "16:20",
          thumbnail: "/images/video-thumbnails/blue-card-process.jpg",
          url: "/videos/blue-card-process.mp4"
        },
        {
          title: "Job Search in Germany",
          duration: "19:45",
          thumbnail: "/images/video-thumbnails/germany-job-search.jpg",
          url: "/videos/germany-job-search.mp4"
        },
        {
          title: "German Culture and Integration",
          duration: "24:15",
          thumbnail: "/images/video-thumbnails/german-culture.jpg",
          url: "/videos/german-culture-integration.mp4"
        }
      ],
      checklists: [
        {
          name: "Pre-Departure Checklist",
          items: [
            "Valid passport (6+ months)",
            "Visa approval notice",
            "Flight bookings",
            "Accommodation arrangements",
            "Health insurance proof",
            "Bank account research",
            "Anmeldung appointment booking",
            "German language app download",
            "Weather-appropriate clothing",
            "Emergency contacts list"
          ]
        },
        {
          name: "Document Preparation Checklist",
          items: [
            "University degree certificate",
            "Transcripts and academic records",
            "Work experience certificates",
            "Job offer letter (if applicable)",
            "Police clearance certificates",
            "Medical examination results",
            "Proof of funds",
            "Passport photos (biometric)",
            "Health insurance documentation",
            "Translation of documents (if needed)"
          ]
        }
      ]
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
    },
    premiumFeatures: {
      aiAssessment: {
        available: true,
        features: [
          "Points-based eligibility assessment",
          "Skilled occupation list matching",
          "Document checklist generation",
          "Timeline estimation",
          "Success probability analysis"
        ]
      },
      expertConsultation: {
        available: true,
        consultationTypes: [
          "Skilled migrant consultation",
          "Essential skills visa guidance",
          "Document review consultation",
          "Interview preparation",
          "Settlement planning session"
        ],
        pricing: {
          initial: "NZD 130",
          followUp: "NZD 65"
        }
      },
      documentReview: {
        available: true,
        services: [
          "Complete application review",
          "Document verification",
          "Translation services",
          "Form filling assistance",
          "Quality assurance check"
        ],
        turnaroundTime: "48-72 hours"
      },
      priorityProcessing: {
        available: true,
        benefits: [
          "Priority queue access",
          "Dedicated case manager",
          "Faster response times",
          "Expedited document processing",
          "Premium support channel"
        ]
      },
      exclusiveContent: {
        available: true,
        contentTypes: [
          "Skilled migrant guides",
          "Essential skills resources",
          "Sample application forms",
          "Interview preparation",
          "Settlement checklists"
        ]
      }
    },
    successStories: [
      {
        name: "John Matthews",
        nationality: "American",
        visaType: "Skilled Migrant Category",
        processingTime: "12 months",
        testimonial: "The AI assessment helped me understand the points system and improve my score. Expert consultation was key to my successful application.",
        rating: 5
      },
      {
        name: "Priya Sharma",
        nationality: "Indian",
        visaType: "Essential Skills Work Visa",
        processingTime: "4 months",
        testimonial: "Document review service was excellent. They helped me prepare a complete application that got approved without any issues.",
        rating: 5
      },
      {
        name: "Michael Brown",
        nationality: "British",
        visaType: "Partner Visa",
        processingTime: "16 months",
        testimonial: "Expert guidance through the partner visa process was invaluable. Professional service with great attention to detail.",
        rating: 5
      }
    ],
    expertTips: [
      {
        category: "Skilled Migrant Success",
        tips: [
          "Aim for 180+ points for competitive chances",
          "Get your qualifications assessed early",
          "Secure a skilled job offer for bonus points",
          "Consider Auckland vs. other regions for points",
          "Prepare for the English language requirements"
        ]
      },
      {
        category: "Application Preparation",
        tips: [
          "Start document collection 6 months in advance",
          "Get police certificates from all relevant countries",
          "Ensure medical exams are done by panel physicians",
          "Keep detailed records of work experience",
          "Research skill shortage lists for job opportunities"
        ]
      },
      {
        category: "Settlement Success",
        tips: [
          "Research housing costs in your target city",
          "Connect with local communities before arrival",
          "Understand the cost of living differences",
          "Learn about Kiwi culture and work environment",
          "Set up banking and IRD number immediately"
        ]
      }
    ],
    resources: {
      documents: [
        {
          name: "New Zealand Immigration Guide",
          type: "PDF",
          size: "2.6 MB",
          downloadUrl: "/downloads/nz-immigration-guide.pdf"
        },
        {
          name: "Points Calculator Worksheet",
          type: "Excel",
          size: "380 KB",
          downloadUrl: "/downloads/nz-points-calculator.xlsx"
        },
        {
          name: "Essential Skills Visa Guide",
          type: "PDF",
          size: "1.4 MB",
          downloadUrl: "/downloads/essential-skills-guide.pdf"
        }
      ],
      videos: [
        {
          title: "Skilled Migrant Category Process",
          duration: "17:30",
          thumbnail: "/images/video-thumbnails/nz-skilled-migrant.jpg",
          url: "/videos/nz-skilled-migrant-process.mp4"
        },
        {
          title: "Essential Skills Visa Application",
          duration: "21:15",
          thumbnail: "/images/video-thumbnails/nz-essential-skills.jpg",
          url: "/videos/nz-essential-skills-visa.mp4"
        },
        {
          title: "Settlement in New Zealand",
          duration: "19:45",
          thumbnail: "/images/video-thumbnails/nz-settlement.jpg",
          url: "/videos/nz-settlement-guide.mp4"
        }
      ],
      checklists: [
        {
          name: "Pre-Departure Checklist",
          items: [
            "Valid passport (6+ months)",
            "Visa approval notice",
            "Flight bookings",
            "Accommodation arrangements",
            "Bank account setup",
            "IRD number application",
            "Healthcare registration",
            "Driver's license conversion research",
            "Job search preparation",
            "Emergency contacts"
          ]
        },
        {
          name: "Document Collection Checklist",
          items: [
            "Birth certificate",
            "Educational certificates",
            "Work experience references",
            "English test results",
            "Police certificates",
            "Medical examination results",
            "Proof of funds",
            "Passport photos",
            "Marriage certificate (if applicable)",
            "Children's documents (if applicable)"
          ]
        }
      ]
    }
  }
];

export const getPremiumCountryBySlug = (slug: string): PremiumCountryData | undefined => {
  return premiumCountriesData.find(country => country.slug === slug);
};

export const getAllPremiumCountries = (): PremiumCountryData[] => {
  return premiumCountriesData;
};