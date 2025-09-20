// Database models and interfaces for Vanhsya application

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  country?: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  preferences: UserPreferences;
}

export interface UserPreferences {
  language: string;
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  theme: 'light' | 'dark' | 'auto';
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  source: string; // Which form/page it came from
  status: 'new' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
  metadata?: Record<string, any>;
}

export interface EligibilityAssessment {
  id: string;
  userId?: string;
  sessionId: string;
  country: string;
  age: number;
  education: string;
  workExperience: number;
  language: {
    english: number;
    french?: number;
  };
  funds: number;
  score: number;
  recommendations: string[];
  createdAt: Date;
  ipAddress?: string;
}

export interface DocumentChecklist {
  id: string;
  userId?: string;
  sessionId: string;
  country: string;
  visaType: string;
  personalInfo: {
    age: number;
    maritalStatus: string;
    hasChildren: boolean;
    education: string;
  };
  documents: DocumentItem[];
  timeline: TimelinePhase[];
  totalEstimatedTime: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DocumentItem {
  id: string;
  name: string;
  description: string;
  required: boolean;
  category: 'identity' | 'education' | 'work' | 'financial' | 'medical' | 'legal' | 'other';
  deadline?: string;
  tips: string[];
  alternatives?: string[];
  status?: 'pending' | 'in_progress' | 'completed' | 'not_applicable';
}

export interface TimelinePhase {
  phase: string;
  duration: string;
  tasks: string[];
  status?: 'pending' | 'in_progress' | 'completed';
}

export interface ScamVerification {
  id: string;
  type: 'url' | 'email' | 'company' | 'offer';
  content: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  score: number;
  flags: string[];
  recommendations: string[];
  verified: boolean;
  reportedBy?: string;
  createdAt: Date;
  metadata?: Record<string, any>;
}

export interface ChatSession {
  id: string;
  userId?: string;
  sessionId: string;
  messages: ChatMessage[];
  context?: string;
  language: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  metadata?: {
    tokens?: number;
    model?: string;
    confidence?: number;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  email?: string;
  countryFrom: string;
  countryTo: string;
  service: string;
  rating: number;
  quote: string;
  timelineMonths: number;
  isVerified: boolean;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
  metadata?: {
    caseNumber?: string;
    consultant?: string;
    photos?: string[];
  };
}

export interface AnalyticsEvent {
  id: string;
  event: string;
  userId?: string;
  sessionId: string;
  page: string;
  properties: Record<string, any>;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
  referrer?: string;
}

export interface ServiceInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service: string;
  country: string;
  urgency: 'low' | 'medium' | 'high';
  budget?: string;
  message: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'closed';
  assignedTo?: string;
  followUpDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  notes?: string[];
}

export interface SystemLog {
  id: string;
  level: 'debug' | 'info' | 'warn' | 'error' | 'fatal';
  message: string;
  service: string;
  userId?: string;
  sessionId?: string;
  error?: {
    name: string;
    message: string;
    stack?: string;
  };
  metadata?: Record<string, any>;
  timestamp: Date;
}

// Database table schemas for PostgreSQL
export const DATABASE_SCHEMAS = {
  users: `
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email VARCHAR(255) UNIQUE NOT NULL,
      name VARCHAR(255) NOT NULL,
      phone VARCHAR(50),
      country VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      is_active BOOLEAN DEFAULT true,
      preferences JSONB DEFAULT '{}'::jsonb
    );
    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);
  `,

  contact_submissions: `
    CREATE TABLE IF NOT EXISTS contact_submissions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(50),
      subject VARCHAR(500) NOT NULL,
      message TEXT NOT NULL,
      source VARCHAR(100) NOT NULL,
      status VARCHAR(20) DEFAULT 'new',
      priority VARCHAR(20) DEFAULT 'medium',
      assigned_to VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      metadata JSONB DEFAULT '{}'::jsonb
    );
    CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_submissions(status);
    CREATE INDEX IF NOT EXISTS idx_contact_created_at ON contact_submissions(created_at);
  `,

  eligibility_assessments: `
    CREATE TABLE IF NOT EXISTS eligibility_assessments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id),
      session_id VARCHAR(255) NOT NULL,
      country VARCHAR(100) NOT NULL,
      age INTEGER NOT NULL,
      education VARCHAR(100) NOT NULL,
      work_experience INTEGER NOT NULL,
      language JSONB NOT NULL,
      funds DECIMAL(12,2) NOT NULL,
      score INTEGER NOT NULL,
      recommendations JSONB NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      ip_address INET
    );
    CREATE INDEX IF NOT EXISTS idx_eligibility_session ON eligibility_assessments(session_id);
    CREATE INDEX IF NOT EXISTS idx_eligibility_country ON eligibility_assessments(country);
  `,

  document_checklists: `
    CREATE TABLE IF NOT EXISTS document_checklists (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id),
      session_id VARCHAR(255) NOT NULL,
      country VARCHAR(100) NOT NULL,
      visa_type VARCHAR(100) NOT NULL,
      personal_info JSONB NOT NULL,
      documents JSONB NOT NULL,
      timeline JSONB NOT NULL,
      total_estimated_time VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_checklist_session ON document_checklists(session_id);
    CREATE INDEX IF NOT EXISTS idx_checklist_country ON document_checklists(country);
  `,

  scam_verifications: `
    CREATE TABLE IF NOT EXISTS scam_verifications (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      type VARCHAR(20) NOT NULL,
      content TEXT NOT NULL,
      risk_level VARCHAR(20) NOT NULL,
      score INTEGER NOT NULL,
      flags JSONB NOT NULL,
      recommendations JSONB NOT NULL,
      verified BOOLEAN DEFAULT false,
      reported_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      metadata JSONB DEFAULT '{}'::jsonb
    );
    CREATE INDEX IF NOT EXISTS idx_scam_type ON scam_verifications(type);
    CREATE INDEX IF NOT EXISTS idx_scam_risk_level ON scam_verifications(risk_level);
  `,

  chat_sessions: `
    CREATE TABLE IF NOT EXISTS chat_sessions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id),
      session_id VARCHAR(255) NOT NULL,
      messages JSONB NOT NULL DEFAULT '[]'::jsonb,
      context TEXT,
      language VARCHAR(10) DEFAULT 'en',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      is_active BOOLEAN DEFAULT true
    );
    CREATE INDEX IF NOT EXISTS idx_chat_session ON chat_sessions(session_id);
    CREATE INDEX IF NOT EXISTS idx_chat_user ON chat_sessions(user_id);
  `,

  testimonials: `
    CREATE TABLE IF NOT EXISTS testimonials (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255),
      country_from VARCHAR(100) NOT NULL,
      country_to VARCHAR(100) NOT NULL,
      service VARCHAR(255) NOT NULL,
      rating INTEGER CHECK (rating >= 1 AND rating <= 5),
      quote TEXT NOT NULL,
      timeline_months INTEGER,
      is_verified BOOLEAN DEFAULT false,
      is_published BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      metadata JSONB DEFAULT '{}'::jsonb
    );
    CREATE INDEX IF NOT EXISTS idx_testimonials_published ON testimonials(is_published);
    CREATE INDEX IF NOT EXISTS idx_testimonials_rating ON testimonials(rating);
  `,

  analytics_events: `
    CREATE TABLE IF NOT EXISTS analytics_events (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      event VARCHAR(255) NOT NULL,
      user_id UUID REFERENCES users(id),
      session_id VARCHAR(255) NOT NULL,
      page VARCHAR(500) NOT NULL,
      properties JSONB NOT NULL DEFAULT '{}'::jsonb,
      timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      ip_address INET,
      user_agent TEXT,
      referrer TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_analytics_event ON analytics_events(event);
    CREATE INDEX IF NOT EXISTS idx_analytics_timestamp ON analytics_events(timestamp);
    CREATE INDEX IF NOT EXISTS idx_analytics_session ON analytics_events(session_id);
  `,

  service_inquiries: `
    CREATE TABLE IF NOT EXISTS service_inquiries (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(50),
      service VARCHAR(255) NOT NULL,
      country VARCHAR(100) NOT NULL,
      urgency VARCHAR(20) DEFAULT 'medium',
      budget VARCHAR(100),
      message TEXT NOT NULL,
      status VARCHAR(20) DEFAULT 'new',
      assigned_to VARCHAR(255),
      follow_up_date DATE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      notes JSONB DEFAULT '[]'::jsonb
    );
    CREATE INDEX IF NOT EXISTS idx_inquiries_status ON service_inquiries(status);
    CREATE INDEX IF NOT EXISTS idx_inquiries_service ON service_inquiries(service);
  `,

  system_logs: `
    CREATE TABLE IF NOT EXISTS system_logs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      level VARCHAR(10) NOT NULL,
      message TEXT NOT NULL,
      service VARCHAR(100) NOT NULL,
      user_id UUID REFERENCES users(id),
      session_id VARCHAR(255),
      error JSONB,
      metadata JSONB DEFAULT '{}'::jsonb,
      timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_logs_level ON system_logs(level);
    CREATE INDEX IF NOT EXISTS idx_logs_service ON system_logs(service);
    CREATE INDEX IF NOT EXISTS idx_logs_timestamp ON system_logs(timestamp);
  `
};