import { NextRequest, NextResponse } from 'next/server';
import { logger } from '@/lib/services/logger';

interface ChecklistRequest {
  country: string;
  visaType: string;
  applicantProfile: {
    age: number;
    maritalStatus: 'single' | 'married' | 'divorced' | 'widowed';
    hasChildren: boolean;
    education: string;
    workExperience: number;
    currentCountry: string;
  };
  timeline?: string;
}

interface DocumentItem {
  id: string;
  name: string;
  description: string;
  required: boolean;
  category: 'identity' | 'education' | 'work' | 'financial' | 'medical' | 'legal' | 'other';
  deadline?: string;
  tips: string[];
  alternatives?: string[];
}

interface ChecklistResponse {
  documents: DocumentItem[];
  timeline: {
    phase: string;
    duration: string;
    tasks: string[];
  }[];
  totalEstimatedTime: string;
  criticalDeadlines: string[];
  tips: string[];
}

export async function POST(request: NextRequest) {
  try {
    const body: ChecklistRequest = await request.json();
    
    if (!body.country || !body.visaType || !body.applicantProfile) {
      return NextResponse.json(
        { success: false, error: 'Country, visa type, and applicant profile are required' },
        { status: 400 }
      );
    }

    const checklist = generateChecklist(body);

    return NextResponse.json({
      success: true,
      checklist,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    logger.error('Checklist API error', { error: error as Error });
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function generateChecklist(request: ChecklistRequest): ChecklistResponse {
  const documents: DocumentItem[] = [];
  const timeline: ChecklistResponse['timeline'] = [];
  const criticalDeadlines: string[] = [];
  const tips: string[] = [];

  // Base documents for all applications
  const baseDocuments: DocumentItem[] = [
    {
      id: 'passport',
      name: 'Valid Passport',
      description: 'Current passport with at least 6 months validity',
      required: true,
      category: 'identity',
      tips: [
        'Ensure passport has blank pages for visa stamps',
        'Make certified copies of all pages',
        'Check expiration date carefully'
      ]
    },
    {
      id: 'photos',
      name: 'Passport Photos',
      description: 'Recent passport-sized photographs meeting specific requirements',
      required: true,
      category: 'identity',
      tips: [
        'Follow exact size and background requirements',
        'Use professional photography services',
        'Get extra copies for multiple applications'
      ]
    },
    {
      id: 'birth-certificate',
      name: 'Birth Certificate',
      description: 'Official birth certificate with apostille/authentication',
      required: true,
      category: 'identity',
      tips: [
        'Obtain certified copy from vital records office',
        'Get apostille or authentication as required',
        'Translate if not in English/French'
      ]
    }
  ];

  documents.push(...baseDocuments);

  // Country and visa type specific documents
  switch (request.country.toLowerCase()) {
    case 'canada':
      documents.push(...getCanadaDocuments(request));
      timeline.push(...getCanadaTimeline(request));
      break;
    case 'australia':
      documents.push(...getAustraliaDocuments(request));
      timeline.push(...getAustraliaTimeline(request));
      break;
    case 'new zealand':
      documents.push(...getNewZealandDocuments(request));
      timeline.push(...getNewZealandTimeline(request));
      break;
    default:
      documents.push(...getGenericDocuments(request));
      timeline.push(...getGenericTimeline(request));
  }

  // Add profile-specific documents
  if (request.applicantProfile.maritalStatus === 'married') {
    documents.push({
      id: 'marriage-certificate',
      name: 'Marriage Certificate',
      description: 'Official marriage certificate with authentication',
      required: true,
      category: 'legal',
      tips: [
        'Obtain certified copy from marriage registry',
        'Get apostille or authentication',
        'Include spouse in application if applicable'
      ]
    });
  }

  if (request.applicantProfile.hasChildren) {
    documents.push({
      id: 'children-documents',
      name: 'Children\'s Documents',
      description: 'Birth certificates and custody documents for all children',
      required: true,
      category: 'legal',
      tips: [
        'Include all dependent children',
        'Provide custody agreements if applicable',
        'Get consent letters from other parent if needed'
      ]
    });
  }

  // Generate tips and deadlines
  tips.push(
    'Start document collection at least 6 months before application',
    'Keep original documents safe and use certified copies',
    'Translate all non-English documents by certified translators',
    'Organize documents in the order specified by immigration office'
  );

  criticalDeadlines.push(
    'Language test results valid for 2 years',
    'Medical exams valid for 1 year',
    'Police certificates valid for 1 year'
  );

  return {
    documents,
    timeline,
    totalEstimatedTime: calculateTotalTime(timeline),
    criticalDeadlines,
    tips
  };
}

function getCanadaDocuments(request: ChecklistRequest): DocumentItem[] {
  const docs: DocumentItem[] = [
    {
      id: 'language-test',
      name: 'Language Test Results',
      description: 'IELTS, CELPIP, or TEF results for English/French proficiency',
      required: true,
      category: 'education',
      tips: [
        'Results valid for 2 years from test date',
        'Minimum CLB 7 for most programs',
        'Consider retaking if scores are borderline'
      ]
    },
    {
      id: 'eca',
      name: 'Educational Credential Assessment',
      description: 'ECA report from designated organization',
      required: true,
      category: 'education',
      tips: [
        'Use WES, ICAS, or other designated organizations',
        'Process takes 4-8 weeks',
        'Include all post-secondary credentials'
      ]
    },
    {
      id: 'reference-letters',
      name: 'Employment Reference Letters',
      description: 'Letters from current and previous employers',
      required: true,
      category: 'work',
      tips: [
        'Include job duties, salary, and employment dates',
        'Use company letterhead',
        'Get letters notarized if possible'
      ]
    }
  ];

  if (request.visaType.toLowerCase().includes('express entry')) {
    docs.push({
      id: 'pof',
      name: 'Proof of Funds',
      description: 'Bank statements showing settlement funds',
      required: true,
      category: 'financial',
      tips: [
        'Show 6 months of banking history',
        'Funds must be readily available',
        'Get bank letter confirming account details'
      ]
    });
  }

  return docs;
}

function getAustraliaDocuments(request: ChecklistRequest): DocumentItem[] {
  return [
    {
      id: 'skills-assessment',
      name: 'Skills Assessment',
      description: 'Positive skills assessment from relevant authority',
      required: true,
      category: 'work',
      tips: [
        'Apply to correct assessing authority for your occupation',
        'Process can take 3-6 months',
        'Ensure qualifications meet Australian standards'
      ]
    },
    {
      id: 'english-test',
      name: 'English Language Test',
      description: 'IELTS, PTE, or TOEFL results',
      required: true,
      category: 'education',
      tips: [
        'Minimum score varies by visa subclass',
        'Results valid for 3 years',
        'Consider multiple test attempts'
      ]
    }
  ];
}

function getNewZealandDocuments(request: ChecklistRequest): DocumentItem[] {
  return [
    {
      id: 'job-offer',
      name: 'Job Offer (if applicable)',
      description: 'Employment offer from New Zealand employer',
      required: false,
      category: 'work',
      tips: [
        'Significantly improves application chances',
        'Employer may need to prove no suitable NZ candidates',
        'Job must match your qualifications'
      ]
    }
  ];
}

function getGenericDocuments(request: ChecklistRequest): DocumentItem[] {
  return [
    {
      id: 'police-certificate',
      name: 'Police Clearance Certificate',
      description: 'Criminal background check from all countries of residence',
      required: true,
      category: 'legal',
      tips: [
        'Required from all countries lived in for 6+ months',
        'Valid for 1 year from issue date',
        'Process time varies by country'
      ]
    }
  ];
}

function getCanadaTimeline(request: ChecklistRequest): ChecklistResponse['timeline'] {
  return [
    {
      phase: 'Preparation',
      duration: '3-6 months',
      tasks: [
        'Take language tests',
        'Get Educational Credential Assessment',
        'Gather employment documents',
        'Prepare financial documents'
      ]
    },
    {
      phase: 'Application',
      duration: '1-2 months',
      tasks: [
        'Create Express Entry profile',
        'Receive Invitation to Apply',
        'Submit complete application',
        'Pay fees'
      ]
    },
    {
      phase: 'Processing',
      duration: '6-8 months',
      tasks: [
        'Medical examinations',
        'Background checks',
        'Additional document requests',
        'Final decision'
      ]
    }
  ];
}

function getAustraliaTimeline(request: ChecklistRequest): ChecklistResponse['timeline'] {
  return [
    {
      phase: 'Skills Assessment',
      duration: '3-6 months',
      tasks: [
        'Apply for skills assessment',
        'Provide additional evidence if required',
        'Receive positive assessment'
      ]
    },
    {
      phase: 'Expression of Interest',
      duration: '1-12 months',
      tasks: [
        'Submit EOI through SkillSelect',
        'Wait for invitation',
        'Maintain updated profile'
      ]
    }
  ];
}

function getNewZealandTimeline(request: ChecklistRequest): ChecklistResponse['timeline'] {
  return [
    {
      phase: 'Application Preparation',
      duration: '2-4 months',
      tasks: [
        'Gather all required documents',
        'Complete health and character checks',
        'Prepare application'
      ]
    }
  ];
}

function getGenericTimeline(request: ChecklistRequest): ChecklistResponse['timeline'] {
  return [
    {
      phase: 'Document Collection',
      duration: '2-4 months',
      tasks: [
        'Gather required documents',
        'Get translations and authentications',
        'Complete application forms'
      ]
    }
  ];
}

function calculateTotalTime(timeline: ChecklistResponse['timeline']): string {
  // Simple calculation - in reality would be more sophisticated
  const phases = timeline.length;
  const avgMonths = phases * 4; // Rough estimate
  return `${avgMonths}-${avgMonths + 6} months`;
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Document Checklist API is available',
    supportedCountries: [
      'Canada',
      'Australia',
      'New Zealand',
      'United Kingdom',
      'United States'
    ],
    visaTypes: [
      'Express Entry (Canada)',
      'Skilled Independent (Australia)',
      'Skilled Migrant (New Zealand)',
      'Work Visa',
      'Student Visa',
      'Family Visa'
    ]
  });
}
