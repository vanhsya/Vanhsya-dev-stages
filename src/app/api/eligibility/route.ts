import { NextRequest, NextResponse } from 'next/server';
import { BaseApiHandler, ValidationRule, createApiHandler } from '@/lib/api/base';
import { logger } from '@/lib/services/logger';

interface EligibilityRequest {
  age: number;
  education: string;
  workExperience: number;
  language: {
    english: number;
    french?: number;
  };
  funds: number;
  country: string;
  maritalStatus?: string;
  hasChildren?: boolean;
}

interface EligibilityResponse {
  score: number;
  eligible: boolean;
  recommendations: string[];
  breakdown: {
    age: number;
    education: number;
    workExperience: number;
    language: number;
    funds: number;
  };
  nextSteps: string[];
}

class EligibilityApiHandler extends BaseApiHandler {
  async handle(): Promise<NextResponse> {
    if (this.request.method === 'POST') {
      return this.handlePost();
    } else if (this.request.method === 'GET') {
      return this.handleGet();
    } else {
      return NextResponse.json(
        { success: false, error: 'Method not allowed' },
        { status: 405 }
      );
    }
  }

  private async handlePost(): Promise<NextResponse> {
    const body = await this.getRequestBody();

    // Validation rules
    const rules: ValidationRule[] = [
      { field: 'age', required: true, type: 'number', min: 18, max: 65 },
      { field: 'education', required: true, type: 'string' },
      { field: 'workExperience', required: true, type: 'number', min: 0, max: 50 },
      { field: 'language', required: true, type: 'object' },
      { field: 'funds', required: true, type: 'number', min: 0 },
      { field: 'country', required: true, type: 'string' },
      { field: 'maritalStatus', required: false, type: 'string' },
      { field: 'hasChildren', required: false, type: 'boolean' }
    ];

    this.validateRequest(rules, body);

    // Additional validation for language object
    if (!body.language.english || typeof body.language.english !== 'number') {
      throw new Error('English language score is required and must be a number');
    }

    const assessment = this.calculateEligibility(body);

    // Log the assessment
    logger.info('Eligibility assessment completed', 'eligibility-api', {
      service: 'eligibility-api',
      sessionId: this.requestId,
      metadata: {
        country: body.country,
        score: assessment.score,
        eligible: assessment.eligible
      }
    });

    // TODO: Store assessment in database
    // const eligibilityRepo = repositoryFactory.getEligibilityRepository();
    // await eligibilityRepo.create({
    //   sessionId: this.requestId,
    //   ...body,
    //   score: assessment.score,
    //   recommendations: assessment.recommendations
    // });

    return this.createSuccessResponse(assessment, 'Eligibility assessment completed');
  }

  private calculateEligibility(request: EligibilityRequest): EligibilityResponse {
    const breakdown = {
      age: this.calculateAgeScore(request.age),
      education: this.calculateEducationScore(request.education),
      workExperience: this.calculateWorkExperienceScore(request.workExperience),
      language: this.calculateLanguageScore(request.language),
      funds: this.calculateFundsScore(request.funds, request.country)
    };

    const totalScore = Object.values(breakdown).reduce((sum, score) => sum + score, 0);
    const eligible = totalScore >= 67; // Minimum score for most countries

    const recommendations = this.generateRecommendations(request, breakdown, totalScore);
    const nextSteps = this.generateNextSteps(request, eligible);

    return {
      score: totalScore,
      eligible,
      recommendations,
      breakdown,
      nextSteps
    };
  }

  private calculateAgeScore(age: number): number {
    if (age >= 18 && age <= 35) return 12;
    if (age >= 36 && age <= 39) return 11;
    if (age >= 40 && age <= 44) return 9;
    if (age >= 45 && age <= 49) return 7;
    if (age >= 50 && age <= 54) return 4;
    return 0;
  }

  private calculateEducationScore(education: string): number {
    const educationLevels: Record<string, number> = {
      'phd': 25,
      'masters': 23,
      'bachelors': 21,
      'diploma': 19,
      'certificate': 15,
      'high_school': 5
    };

    return educationLevels[education.toLowerCase()] || 0;
  }

  private calculateWorkExperienceScore(years: number): number {
    if (years >= 6) return 15;
    if (years >= 4) return 13;
    if (years >= 2) return 11;
    if (years >= 1) return 9;
    return 0;
  }

  private calculateLanguageScore(language: { english: number; french?: number }): number {
    let score = 0;
    
    // English score (CLB levels)
    if (language.english >= 9) score += 24;
    else if (language.english >= 8) score += 22;
    else if (language.english >= 7) score += 16;
    else if (language.english >= 6) score += 9;
    else if (language.english >= 5) score += 6;
    else if (language.english >= 4) score += 6;

    // French bonus (if applicable)
    if (language.french && language.french >= 7) {
      score += 4; // Additional points for French
    }

    return Math.min(score, 28); // Maximum language score
  }

  private calculateFundsScore(funds: number, country: string): number {
    const minimumFunds: Record<string, number> = {
      'canada': 13310,
      'australia': 15000,
      'new_zealand': 12000,
      'uk': 18000,
      'usa': 20000
    };

    const required = minimumFunds[country.toLowerCase()] || 15000;
    return funds >= required ? 5 : 0; // Pass/fail for funds
  }

  private generateRecommendations(
    request: EligibilityRequest, 
    breakdown: any, 
    totalScore: number
  ): string[] {
    const recommendations: string[] = [];

    if (breakdown.age < 10) {
      recommendations.push('Consider applying sooner as age points decrease over time');
    }

    if (breakdown.education < 20) {
      recommendations.push('Consider upgrading your education credentials or getting them assessed');
    }

    if (breakdown.workExperience < 10) {
      recommendations.push('Gain more work experience in your field to increase points');
    }

    if (breakdown.language < 20) {
      recommendations.push('Improve your language test scores (IELTS/CELPIP for English, TEF for French)');
    }

    if (breakdown.funds === 0) {
      recommendations.push('Ensure you have sufficient settlement funds as required');
    }

    if (totalScore < 67) {
      recommendations.push('Consider Provincial Nominee Programs (PNP) for additional points');
      recommendations.push('Look into studying in the destination country for additional points');
    }

    return recommendations;
  }

  private generateNextSteps(request: EligibilityRequest, eligible: boolean): string[] {
    const steps: string[] = [];

    if (eligible) {
      steps.push('Prepare and gather all required documents');
      steps.push('Create your Express Entry profile');
      steps.push('Wait for an Invitation to Apply (ITA)');
      steps.push('Submit your complete application within 60 days of receiving ITA');
    } else {
      steps.push('Work on improving your CRS score');
      steps.push('Consider Provincial Nominee Programs');
      steps.push('Explore study options in the destination country');
      steps.push('Retake language tests to improve scores');
    }

    return steps;
  }

  private async handleGet(): Promise<NextResponse> {
    return this.createSuccessResponse({
      message: 'Eligibility Assessment API is available',
      supportedCountries: [
        'Canada',
        'Australia', 
        'New Zealand',
        'United Kingdom',
        'United States'
      ],
      scoringFactors: [
        'Age (max 12 points)',
        'Education (max 25 points)', 
        'Work Experience (max 15 points)',
        'Language Skills (max 28 points)',
        'Settlement Funds (pass/fail)'
      ],
      minimumScore: 67,
      endpoints: {
        'POST /api/eligibility': 'Calculate eligibility score',
        'GET /api/eligibility': 'Get API information'
      }
    });
  }
}

export const POST = createApiHandler(EligibilityApiHandler);

export const GET = createApiHandler(EligibilityApiHandler);
