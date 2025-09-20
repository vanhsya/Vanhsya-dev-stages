import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, context, language = 'en' } = body;

    if (!message) {
      return NextResponse.json(
        { success: false, error: 'Message is required' },
        { status: 400 }
      );
    }

    // For now, return a mock response
    // TODO: Integrate with OpenAI API when API key is available
    const mockResponse = generateMockResponse(message, context, language);

    return NextResponse.json({
      success: true,
      response: mockResponse,
      timestamp: new Date().toISOString(),
      language
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function generateMockResponse(message: string, context?: string, language: string = 'en') {
  const lowerMessage = message.toLowerCase();
  
  // Immigration-related responses
  if (lowerMessage.includes('visa') || lowerMessage.includes('immigration')) {
    return {
      text: "I can help you with visa and immigration questions! Our AI system analyzes your specific situation and provides personalized guidance. What type of visa are you interested in?",
      suggestions: [
        "Check visa eligibility",
        "Document requirements",
        "Processing times",
        "Success rates"
      ]
    };
  }
  
  if (lowerMessage.includes('eligibility') || lowerMessage.includes('qualify')) {
    return {
      text: "Let me help you check your eligibility! I can assess your qualifications for various immigration programs. Please share some basic information about your education, work experience, and target country.",
      suggestions: [
        "Start eligibility assessment",
        "Compare countries",
        "View requirements",
        "Get recommendations"
      ]
    };
  }
  
  if (lowerMessage.includes('document') || lowerMessage.includes('paperwork')) {
    return {
      text: "Document preparation is crucial for immigration success! I can help you understand what documents you need, how to prepare them, and ensure they meet requirements.",
      suggestions: [
        "Document checklist",
        "Preparation guide",
        "Verification tips",
        "Common mistakes"
      ]
    };
  }
  
  if (lowerMessage.includes('scam') || lowerMessage.includes('fraud')) {
    return {
      text: "Great question about immigration fraud protection! Our ScamShield AI can help verify the legitimacy of immigration offers, agencies, and communications. Stay safe!",
      suggestions: [
        "Verify an agency",
        "Check an offer",
        "Report suspicious activity",
        "Learn red flags"
      ]
    };
  }
  
  // Default response
  return {
    text: "Hello! I'm your AI immigration assistant. I can help you with visa eligibility, document preparation, country comparisons, and fraud protection. How can I assist you today?",
    suggestions: [
      "Check visa eligibility",
      "Get document checklist",
      "Compare countries",
      "Detect scams"
    ]
  };
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'AI Chat API is available',
    features: [
      'Multi-language support',
      'Immigration expertise',
      'Document guidance',
      'Fraud protection',
      'Real-time responses'
    ]
  });
}