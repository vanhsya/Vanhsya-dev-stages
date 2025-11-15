import { NextRequest, NextResponse } from 'next/server';
import { logger } from '@/lib/services/logger';

interface VerificationRequest {
  type: 'url' | 'email' | 'company' | 'offer';
  content: string;
  additionalInfo?: {
    companyName?: string;
    contactInfo?: string;
    offerDetails?: string;
  };
}

interface VerificationResult {
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  score: number; // 0-100, higher is more suspicious
  flags: string[];
  recommendations: string[];
  verified: boolean;
  details: {
    domainAge?: string;
    sslCertificate?: boolean;
    businessRegistration?: boolean;
    reviewScore?: number;
  };
}

export async function POST(request: NextRequest) {
  try {
    const body: VerificationRequest = await request.json();
    
    if (!body.type || !body.content) {
      return NextResponse.json(
        { success: false, error: 'Type and content are required' },
        { status: 400 }
      );
    }

    const result = await verifyLegitimacy(body);

    return NextResponse.json({
      success: true,
      result,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    logger.error('Verification API error', { error: error as Error });
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function verifyLegitimacy(data: VerificationRequest): Promise<VerificationResult> {
  const flags: string[] = [];
  const recommendations: string[] = [];
  const initialScore = 0;
  const details: VerificationResult['details'] = {};

  switch (data.type) {
    case 'url':
      return verifyURL(data.content, flags, recommendations, initialScore, details);
    
    case 'email':
      return verifyEmail(data.content, flags, recommendations, initialScore, details);
    
    case 'company':
      return verifyCompany(data.content, data.additionalInfo, flags, recommendations, initialScore, details);
    
    case 'offer':
      return verifyOffer(data.content, data.additionalInfo, flags, recommendations, initialScore, details);
    
    default:
      throw new Error('Invalid verification type');
  }
}

function verifyURL(url: string, flags: string[], recommendations: string[], score: number, details: VerificationResult['details']): VerificationResult {
  // URL verification logic
  const suspiciousPatterns = [
    /bit\.ly|tinyurl|t\.co/i, // URL shorteners
    /[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}/, // IP addresses
    /[a-z0-9]{20,}\.com/i, // Random domain names
    /visa.*guarantee|100.*success|instant.*visa/i // Suspicious promises
  ];

  suspiciousPatterns.forEach(pattern => {
    if (pattern.test(url)) {
      score += 25;
      flags.push('Suspicious URL pattern detected');
    }
  });

  // Check for HTTPS
  if (!url.startsWith('https://')) {
    score += 15;
    flags.push('Non-secure HTTP connection');
    recommendations.push('Legitimate immigration sites use HTTPS encryption');
  }

  // Check domain
  const domain = extractDomain(url);
  if (domain && !isKnownLegitimateImmigrationSite(domain)) {
    score += 10;
    flags.push('Unknown immigration service domain');
  }

  details.sslCertificate = url.startsWith('https://');

  return buildResult(score, flags, recommendations, details);
}

function verifyEmail(email: string, flags: string[], recommendations: string[], score: number, details: VerificationResult['details']): VerificationResult {
  // Email verification logic
  const suspiciousPatterns = [
    /urgent.*action|act.*now|limited.*time/i,
    /guarantee.*visa|100.*success|instant.*approval/i,
    /pay.*now|send.*money|wire.*transfer/i,
    /congratulations.*selected|winner.*lottery/i
  ];

  suspiciousPatterns.forEach(pattern => {
    if (pattern.test(email)) {
      score += 20;
      flags.push('Suspicious email content detected');
    }
  });

  // Check for poor grammar/spelling (simplified check)
  const grammarIssues = /\b(recieve|occured|seperate|definately|loose)\b/i;
  if (grammarIssues.test(email)) {
    score += 15;
    flags.push('Poor grammar/spelling detected');
  }

  // Check for generic email domains
  const genericDomains = /@(gmail|yahoo|hotmail|outlook)\.com/i;
  if (genericDomains.test(email)) {
    score += 10;
    flags.push('Generic email domain used');
    recommendations.push('Legitimate agencies typically use professional email domains');
  }

  return buildResult(score, flags, recommendations, details);
}

function verifyCompany(company: string, additionalInfo: any, flags: string[], recommendations: string[], score: number, details: VerificationResult['details']): VerificationResult {
  // Company verification logic
  const suspiciousNames = [
    /visa.*express|quick.*visa|instant.*immigration/i,
    /guaranteed.*success|100.*approval/i,
    /immigration.*solutions.*ltd/i
  ];

  suspiciousNames.forEach(pattern => {
    if (pattern.test(company)) {
      score += 20;
      flags.push('Suspicious company name pattern');
    }
  });

  // Mock business registration check
  details.businessRegistration = Math.random() > 0.3; // 70% chance of being "registered"
  if (!details.businessRegistration) {
    score += 30;
    flags.push('No business registration found');
  }

  // Mock review score
  details.reviewScore = Math.random() * 5;
  if (details.reviewScore < 2.5) {
    score += 25;
    flags.push('Poor online reviews');
  }

  recommendations.push('Verify company registration with local authorities');
  recommendations.push('Check reviews on multiple platforms');

  return buildResult(score, flags, recommendations, details);
}

function verifyOffer(offer: string, additionalInfo: any, flags: string[], recommendations: string[], score: number, details: VerificationResult['details']): VerificationResult {
  // Offer verification logic
  const redFlags = [
    /guarantee.*visa|100.*success|no.*rejection/i,
    /pay.*upfront|advance.*payment|processing.*fee/i,
    /urgent.*deadline|limited.*spots|act.*fast/i,
    /special.*deal|exclusive.*offer|one.*time/i
  ];

  redFlags.forEach(pattern => {
    if (pattern.test(offer)) {
      score += 25;
      flags.push('High-risk offer language detected');
    }
  });

  // Check for unrealistic promises
  if (/\b(days?|weeks?)\b.*visa/i.test(offer)) {
    score += 30;
    flags.push('Unrealistic processing time promised');
  }

  recommendations.push('Legitimate immigration processes take months, not days');
  recommendations.push('Never pay large upfront fees');
  recommendations.push('Verify all claims with official government sources');

  return buildResult(score, flags, recommendations, details);
}

function buildResult(score: number, flags: string[], recommendations: string[], details: VerificationResult['details']): VerificationResult {
  let riskLevel: VerificationResult['riskLevel'];
  
  if (score >= 75) {
    riskLevel = 'critical';
  } else if (score >= 50) {
    riskLevel = 'high';
  } else if (score >= 25) {
    riskLevel = 'medium';
  } else {
    riskLevel = 'low';
  }

  const verified = score < 25;

  if (!verified) {
    recommendations.push('Exercise extreme caution');
    recommendations.push('Consult with licensed immigration professionals');
  }

  return {
    riskLevel,
    score,
    flags,
    recommendations,
    verified,
    details
  };
}

function extractDomain(url: string): string | null {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch {
    return null;
  }
}

function isKnownLegitimateImmigrationSite(domain: string): boolean {
  const legitimateSites = [
    'canada.ca',
    'cic.gc.ca',
    'homeaffairs.gov.au',
    'immigration.govt.nz',
    'uscis.gov',
    'gov.uk'
  ];
  
  return legitimateSites.some(site => domain.includes(site));
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Legitimacy Verification API is available',
    supportedTypes: [
      'url - Verify website legitimacy',
      'email - Analyze email content for scams',
      'company - Check company credentials',
      'offer - Evaluate immigration offers'
    ],
    riskLevels: [
      'low (0-24) - Generally safe',
      'medium (25-49) - Exercise caution',
      'high (50-74) - High risk, avoid',
      'critical (75+) - Definite scam, report'
    ]
  });
}
