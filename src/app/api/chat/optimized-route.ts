import { NextResponse } from 'next/server';
import { logger } from '@/lib/services/logger';

interface ChatRequest {
  message: string;
  sessionId?: string;
  context?: Record<string, unknown>;
  language?: string;
  userId?: string;
}

export async function POST(request: Request) {
  const startTime = Date.now();
  
  try {
    const body: ChatRequest = await request.json();
    const { message, sessionId, context, language = 'en', userId = 'anonymous' } = body;

    if (!message) {
      logger.warn('Chat API: Message is required', 'chat', { sessionId });
      return NextResponse.json(
        { success: false, error: 'Message is required' },
        { status: 400 }
      );
    }

    const response = generateEnhancedFallbackResponse(message, context);
    const responseTime = Date.now() - startTime;

    // Enhanced response formatting
    const enhancedResponse = typeof response === 'string' 
      ? { 
          text: response, 
          suggestions: getSmartSuggestions(message, context),
          relatedTopics: getRelatedTopics(message)
        }
      : response;

    return NextResponse.json({
      success: true,
      response: enhancedResponse,
      timestamp: new Date().toISOString(),
      language,
      sessionId,
      userId,
      aiPowered: false,
      performance: {
        responseTime,
        cached: false,
        tokensUsed: 0
      }
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    logger.error('Chat API error', 'chat', {
      service: 'chat',
      error: error instanceof Error ? error : new Error(String(error)),
      metadata: { responseTime }
    });
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        performance: { responseTime }
      },
      { status: 500 }
    );
  }
}

export async function GET(_request: Request) {
  return NextResponse.json({
    success: true,
    message: 'AI Chat API is available',
    features: [
      'Enhanced fallback responses',
      'Context-aware suggestions',
      'Multi-language support',
      'Performance monitoring'
    ]
  });
}

// Enhanced fallback response generation
function generateEnhancedFallbackResponse(message: string, context?: Record<string, unknown>) {
  const lowerMessage = message.toLowerCase();
  
  // Page-specific context responses
  if (context && typeof context === 'object' && 'page' in context && typeof context.page === 'string') {
    const page = context.page;
    if (page.includes('/countries/canada')) {
      return {
        text: "🇨🇦 I can help you with Canada immigration! Express Entry, PNP, and other pathways are available. What specific information do you need about immigrating to Canada?",
        suggestions: ["Calculate CRS score", "Express Entry guide", "PNP programs", "Document checklist"],
        relatedTopics: ["Express Entry System", "Provincial Nominee Programs", "Canadian Experience Class"]
      };
    }
    if (page.includes('/countries/australia')) {
      return {
        text: "🇦🇺 Australia has excellent opportunities through SkillSelect! I can help you understand the points system and visa options. What would you like to know?",
        suggestions: ["Points calculator", "Skilled occupation list", "State nomination", "Visa types"],
        relatedTopics: ["SkillSelect System", "State Nomination", "Skilled Occupation List"]
      };
    }
    if (page.includes('/ai-tools/')) {
      return {
        text: "I see you're exploring our AI tools! I can guide you through our calculators, document wizards, and other features. Which tool interests you?",
        suggestions: ["Eligibility calculator", "Document wizard", "Scam detector", "AI features"],
        relatedTopics: ["AI Eligibility Assessment", "Document Preparation AI", "Scam Protection"]
      };
    }
  }
  
  // Enhanced message-based responses
  if (lowerMessage.includes('canada') || lowerMessage.includes('express entry')) {
    return {
      text: "🇨🇦 Canada offers excellent opportunities through Express Entry! I can help you calculate your CRS score and understand the requirements.",
      suggestions: ["Calculate CRS score", "Express Entry requirements", "PNP programs", "Processing times"],
      relatedTopics: ["Comprehensive Ranking System", "Federal Skilled Worker", "Canadian Experience Class"]
    };
  }
  
  if (lowerMessage.includes('australia')) {
    return {
      text: "🇦🇺 Australia's points-based system offers great opportunities for skilled workers. Let me help you explore your options!",
      suggestions: ["Points calculator", "Skilled occupation list", "State nomination", "Visa requirements"],
      relatedTopics: ["SkillSelect Points", "State Nomination", "Skilled Migration"]
    };
  }
  
  if (lowerMessage.includes('eligibility') || lowerMessage.includes('qualify')) {
    return {
      text: "I can assess your immigration eligibility! Please share your education, work experience, and target country for personalized guidance.",
      suggestions: ["Start assessment", "Compare countries", "View requirements", "Get recommendations"],
      relatedTopics: ["Eligibility Requirements", "Points Assessment", "Country Comparison"]
    };
  }
  
  if (lowerMessage.includes('document') || lowerMessage.includes('paperwork')) {
    return {
      text: "📄 Document preparation is crucial! I can provide country-specific checklists and preparation guidance to ensure your success.",
      suggestions: ["Document checklist", "Preparation guide", "Translation services", "Common mistakes"],
      relatedTopics: ["Document Requirements", "Translation Services", "Application Preparation"]
    };
  }
  
  if (lowerMessage.includes('cost') || lowerMessage.includes('fee') || lowerMessage.includes('price')) {
    return {
      text: "💰 Immigration costs vary by country and visa type. I can provide detailed breakdowns including government fees and service costs.",
      suggestions: ["Cost calculator", "Payment plans", "Government fees", "Hidden costs"],
      relatedTopics: ["Government Fees", "Service Costs", "Payment Options"]
    };
  }
  
  if (lowerMessage.includes('scam') || lowerMessage.includes('fraud')) {
    return {
      text: "🛡️ Our ScamAI protects you from immigration fraud! I can verify agencies, offers, and communications for legitimacy.",
      suggestions: ["Verify agency", "Check offer", "Report fraud", "Safety tips"],
      relatedTopics: ["Fraud Protection", "Agency Verification", "Scam Detection"]
    };
  }

  // Enhanced default response
  return {
    text: "Hello! I'm your VANHSYA AI assistant. I can help with immigration eligibility, document preparation, country comparisons, and fraud protection. How can I assist you?",
    suggestions: ["Check eligibility", "Document help", "Compare countries", "Fraud protection", "Book consultation"],
    relatedTopics: ["Immigration Process", "Document Requirements", "Country Comparison", "Professional Consultation"]
  };
}

// Smart suggestion generator
function getSmartSuggestions(message: string, context?: Record<string, unknown>) {
  const lowerMessage = message.toLowerCase();
  
  const suggestionSets = {
    canada: ["Calculate CRS score", "Express Entry guide", "PNP programs"],
    australia: ["Points calculator", "Skilled occupation list", "State nomination"],
    eligibility: ["Start assessment", "Compare countries", "View requirements"],
    document: ["Document checklist", "Preparation guide", "Translation services"],
    cost: ["Cost calculator", "Payment plans", "Government fees"],
    scam: ["Verify agency", "Check offer", "Safety tips"],
    default: ["Check eligibility", "Document help", "Compare countries", "Book consultation"]
  };

  for (const [keyword, suggestions] of Object.entries(suggestionSets)) {
    if (lowerMessage.includes(keyword)) {
      return suggestions;
    }
  }
  
  return suggestionSets.default;
}

// Related topics generator
function getRelatedTopics(message: string) {
  const lowerMessage = message.toLowerCase();
  
  const topicMap = {
    canada: ["Express Entry", "Provincial Nominee Programs", "CRS Calculator"],
    australia: ["SkillSelect", "Points System", "State Nomination"],
    uk: ["Skilled Worker Visa", "Global Talent", "Tier 2"],
    usa: ["EB Categories", "H1B Visa", "Green Card Process"],
    eligibility: ["Points Assessment", "Requirements", "Country Comparison"],
    document: ["Document Checklist", "Translation", "Application Process"],
    cost: ["Fee Structure", "Payment Plans", "Government Charges"],
    default: ["Immigration Process", "Professional Help", "Success Stories"]
  };

  for (const [keyword, topics] of Object.entries(topicMap)) {
    if (lowerMessage.includes(keyword)) {
      return topics;
    }
  }
  
  return topicMap.default;
}
