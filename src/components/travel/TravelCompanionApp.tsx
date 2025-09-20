'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Navigation, 
  Plane, 
  Users, 
  Brain, 
  Clock, 
  Star, 
  Trophy, 
  Target, 
  Compass, 
  Route, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  Heart, 
  Shield, 
  Zap, 
  Globe, 
  Camera, 
  MessageCircle, 
  Phone, 
  Video, 
  FileText, 
  Award, 
  Bookmark, 
  Share2, 
  Download, 
  Upload, 
  Settings, 
  Bell, 
  Search, 
  Filter, 
  Map, 
  Smartphone, 
  Wifi, 
  Battery, 
  Signal,
  UserCheck,
  UserPlus,
  Handshake,
  Briefcase,
  GraduationCap,
  Home,
  Car,
  CreditCard,
  Calculator,
  BarChart3,
  TrendingUp,
  Activity,
  Layers,
  Network,
  Database,
  Lock,
  Eye,
  EyeOff,
  RefreshCw,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  Plus,
  Minus,
  X,
  Check,
  Info,
  HelpCircle,
  ExternalLink
} from 'lucide-react';

interface JourneyStep {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'pending' | 'blocked';
  estimatedDuration: string;
  actualDuration?: string;
  completedDate?: Date;
  documents: string[];
  aiInsights: string[];
  partnerRecommendations: string[];
}

interface ImmigrationPartner {
  id: string;
  name: string;
  type: 'lawyer' | 'consultant' | 'agency' | 'mentor';
  rating: number;
  reviews: number;
  specialization: string[];
  countries: string[];
  languages: string[];
  experience: number;
  successRate: number;
  responseTime: string;
  hourlyRate: number;
  avatar: string;
  verified: boolean;
  online: boolean;
  matchScore: number;
}

interface AIGuidance {
  id: string;
  type: 'tip' | 'warning' | 'recommendation' | 'insight';
  title: string;
  content: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
  timestamp: Date;
  actionable: boolean;
  relatedSteps: string[];
}

interface GameElement {
  id: string;
  name: string;
  description: string;
  points: number;
  badge: string;
  unlocked: boolean;
  progress: number;
  requirement: string;
}

const TravelCompanionApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('journey');
  const [journeySteps, setJourneySteps] = useState<JourneyStep[]>([]);
  const [partners, setPartners] = useState<ImmigrationPartner[]>([]);
  const [aiGuidance, setAiGuidance] = useState<AIGuidance[]>([]);
  const [gameElements, setGameElements] = useState<GameElement[]>([]);
  const [selectedPartner, setSelectedPartner] = useState<ImmigrationPartner | null>(null);
  const [userProgress, setUserProgress] = useState({
    totalPoints: 2450,
    level: 7,
    completedSteps: 12,
    totalSteps: 25,
    badges: 8,
    streak: 15
  });

  const tabs = [
    { id: 'journey', label: 'Journey Tracker', icon: <Route className="w-5 h-5" /> },
    { id: 'partners', label: 'Partner Matching', icon: <Users className="w-5 h-5" /> },
    { id: 'ai-guidance', label: 'AI Guidance', icon: <Brain className="w-5 h-5" /> },
    { id: 'gamification', label: 'Learning Games', icon: <Trophy className="w-5 h-5" /> }
  ];

  useEffect(() => {
    // Initialize journey steps
    setJourneySteps([
      {
        id: 'assessment',
        title: 'Initial Assessment',
        description: 'Complete your immigration eligibility assessment',
        status: 'completed',
        estimatedDuration: '30 minutes',
        actualDuration: '25 minutes',
        completedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        documents: ['Passport', 'Education certificates', 'Work experience letters'],
        aiInsights: ['Your profile shows strong potential for Express Entry', 'Consider improving language scores for better ranking'],
        partnerRecommendations: ['Immigration lawyer specializing in Express Entry', 'Language training consultant']
      },
      {
        id: 'documentation',
        title: 'Document Preparation',
        description: 'Gather and prepare all required documents',
        status: 'in-progress',
        estimatedDuration: '2-3 weeks',
        documents: ['Educational credential assessment', 'Language test results', 'Police clearance'],
        aiInsights: ['Missing documents may delay your application by 4-6 weeks', 'Consider expedited processing for critical documents'],
        partnerRecommendations: ['Document preparation specialist', 'Credential assessment agency']
      },
      {
        id: 'application',
        title: 'Application Submission',
        description: 'Submit your immigration application',
        status: 'pending',
        estimatedDuration: '1 week',
        documents: ['Complete application form', 'Supporting documents', 'Payment receipt'],
        aiInsights: ['Best submission time is Tuesday-Thursday for faster processing', 'Double-check all forms before submission'],
        partnerRecommendations: ['Application review specialist', 'Immigration consultant']
      },
      {
        id: 'processing',
        title: 'Application Processing',
        description: 'Wait for application processing and respond to requests',
        status: 'pending',
        estimatedDuration: '6-8 months',
        documents: ['Additional documents if requested', 'Medical examination', 'Biometrics'],
        aiInsights: ['Processing times are currently 15% faster than average', 'Prepare for potential additional document requests'],
        partnerRecommendations: ['Case tracking specialist', 'Medical examination coordinator']
      },
      {
        id: 'decision',
        title: 'Decision & Next Steps',
        description: 'Receive decision and plan your move',
        status: 'pending',
        estimatedDuration: '2-4 weeks',
        documents: ['Visa/permit documents', 'Travel arrangements', 'Settlement planning'],
        aiInsights: ['Start planning your move 2 months before visa expiry', 'Research settlement services in your destination'],
        partnerRecommendations: ['Settlement consultant', 'Relocation specialist']
      }
    ]);

    // Initialize immigration partners
    setPartners([
      {
        id: 'sarah-chen',
        name: 'Sarah Chen',
        type: 'lawyer',
        rating: 4.9,
        reviews: 127,
        specialization: ['Express Entry', 'Provincial Nominee Program', 'Family Sponsorship'],
        countries: ['Canada', 'Australia'],
        languages: ['English', 'Mandarin', 'Cantonese'],
        experience: 12,
        successRate: 96.8,
        responseTime: '< 2 hours',
        hourlyRate: 350,
        avatar: '/images/partners/sarah-chen.jpg',
        verified: true,
        online: true,
        matchScore: 98
      },
      {
        id: 'michael-rodriguez',
        name: 'Michael Rodriguez',
        type: 'consultant',
        rating: 4.8,
        reviews: 89,
        specialization: ['Work Permits', 'Student Visas', 'Permanent Residence'],
        countries: ['USA', 'Canada', 'UK'],
        languages: ['English', 'Spanish', 'French'],
        experience: 8,
        successRate: 94.2,
        responseTime: '< 4 hours',
        hourlyRate: 275,
        avatar: '/images/partners/michael-rodriguez.jpg',
        verified: true,
        online: false,
        matchScore: 92
      },
      {
        id: 'priya-sharma',
        name: 'Priya Sharma',
        type: 'mentor',
        rating: 4.7,
        reviews: 156,
        specialization: ['Settlement Services', 'Job Search', 'Cultural Integration'],
        countries: ['Canada', 'Australia', 'New Zealand'],
        languages: ['English', 'Hindi', 'Punjabi'],
        experience: 6,
        successRate: 91.5,
        responseTime: '< 1 hour',
        hourlyRate: 125,
        avatar: '/images/partners/priya-sharma.jpg',
        verified: true,
        online: true,
        matchScore: 87
      }
    ]);

    // Initialize AI guidance
    setAiGuidance([
      {
        id: 'urgent-doc',
        type: 'warning',
        title: 'Document Expiry Alert',
        content: 'Your passport expires in 8 months. Renew it now to avoid application delays.',
        priority: 'high',
        category: 'Documentation',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        actionable: true,
        relatedSteps: ['documentation']
      },
      {
        id: 'language-tip',
        type: 'tip',
        title: 'Language Score Improvement',
        content: 'Improving your IELTS writing score by 0.5 points could increase your CRS score by 6 points.',
        priority: 'medium',
        category: 'Language',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        actionable: true,
        relatedSteps: ['assessment']
      },
      {
        id: 'processing-insight',
        type: 'insight',
        title: 'Processing Time Update',
        content: 'Current processing times for your application type are 12% faster than the published estimate.',
        priority: 'low',
        category: 'Processing',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        actionable: false,
        relatedSteps: ['processing']
      }
    ]);

    // Initialize game elements
    setGameElements([
      {
        id: 'document-master',
        name: 'Document Master',
        description: 'Complete all document requirements perfectly',
        points: 500,
        badge: '📋',
        unlocked: true,
        progress: 75,
        requirement: 'Submit all required documents without errors'
      },
      {
        id: 'speed-demon',
        name: 'Speed Demon',
        description: 'Complete application steps ahead of schedule',
        points: 300,
        badge: '⚡',
        unlocked: true,
        progress: 40,
        requirement: 'Complete 3 steps ahead of estimated timeline'
      },
      {
        id: 'knowledge-seeker',
        name: 'Knowledge Seeker',
        description: 'Complete all immigration learning modules',
        points: 750,
        badge: '🎓',
        unlocked: false,
        progress: 20,
        requirement: 'Complete 10 learning modules with 90%+ score'
      },
      {
        id: 'community-helper',
        name: 'Community Helper',
        description: 'Help other immigrants with advice and support',
        points: 400,
        badge: '🤝',
        unlocked: false,
        progress: 10,
        requirement: 'Provide helpful advice to 5 community members'
      }
    ]);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-500/20';
      case 'in-progress': return 'text-blue-400 bg-blue-500/20';
      case 'pending': return 'text-yellow-400 bg-yellow-500/20';
      case 'blocked': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5" />;
      case 'in-progress': return <Clock className="w-5 h-5" />;
      case 'pending': return <AlertCircle className="w-5 h-5" />;
      case 'blocked': return <X className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-400/30 bg-red-500/10';
      case 'medium': return 'border-yellow-400/30 bg-yellow-500/10';
      case 'low': return 'border-blue-400/30 bg-blue-500/10';
      default: return 'border-gray-400/30 bg-gray-500/10';
    }
  };

  const getStepColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-gradient-to-br from-green-800/50 to-green-900/50 border-green-400/20';
      case 'in-progress': return 'bg-gradient-to-br from-blue-800/50 to-blue-900/50 border-blue-400/20';
      case 'pending': return 'bg-gradient-to-br from-yellow-800/50 to-yellow-900/50 border-yellow-400/20';
      case 'blocked': return 'bg-gradient-to-br from-red-800/50 to-red-900/50 border-red-400/20';
      default: return 'bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-600/20';
    }
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden">
      {/* Background Effects */}
      <aside className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
      <aside className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
      <aside className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-400/5 to-pink-400/5 rounded-full blur-3xl" />

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <aside className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-400/20 to-purple-400/20 backdrop-blur-sm rounded-full px-6 py-3 border border-blue-400/30 mb-6">
              <Compass className="w-5 h-5 text-blue-400" />
              <span className="text-blue-200 font-medium">AI-Powered Immigration Companion</span>
            </aside>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Your Personal
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Immigration Journey
              </span>
            </h1>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto leading-relaxed">
              Navigate your immigration process with AI guidance, expert partner matching, and gamified learning experiences
            </p>
          </motion.div>
        </header>

        {/* App Interface */}
        <motion.article
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl"
        >
          {/* Progress Overview */}
          <section className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-6 border border-blue-400/20 mb-8">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Target className="w-6 h-6 text-blue-400" />
              Your Immigration Progress
            </h3>
            <aside className="w-full bg-gray-700 rounded-full h-3 mb-4">
              <motion.div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(userProgress.completedSteps / userProgress.totalSteps) * 100}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </aside>
            <section className="flex justify-between text-sm">
              <span className="text-blue-200">
                {userProgress.completedSteps} of {userProgress.totalSteps} steps completed
              </span>
              <span className="text-purple-200 font-medium">
                {Math.round((userProgress.completedSteps / userProgress.totalSteps) * 100)}% Complete
              </span>
            </section>
          </section>

          {/* Navigation Tabs */}
          <nav className="flex border-b border-white/10 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'text-blue-400 border-b-2 border-blue-400 bg-blue-400/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* Tab Content */}
          <main className="p-8">
            {/* Journey Tracker Tab */}
            {activeTab === 'journey' && (
              <section className="space-y-6">
                <header className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                    <Route className="w-8 h-8 text-blue-400" />
                    Immigration Journey Tracker
                  </h3>
                  <p className="text-purple-200 max-w-3xl mx-auto">
                    Track your progress through each step of your immigration journey with real-time updates and AI insights
                  </p>
                </header>

                {/* Journey Steps */}
                <section className="space-y-4">
                  {journeySteps.map((step, index) => (
                    <motion.article
                      key={step.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className={`rounded-2xl p-6 border transition-all duration-300 ${getStepColor(step.status)}`}
                    >
                      {/* Step content remains the same */}
                    </motion.article>
                  ))}
                </section>
              </section>
            )}

            {/* Partner Matching Tab */}
            {activeTab === 'partners' && (
              <section className="space-y-8">
                <header className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                    <Users className="w-8 h-8 text-green-400" />
                    AI-Powered Partner Matching
                  </h3>
                  <p className="text-purple-200 max-w-3xl mx-auto">
                    Connect with verified immigration professionals perfectly matched to your specific needs and journey
                  </p>
                </header>

                {/* Partner Cards */}
                <section className="grid md:grid-cols-2 gap-6">
                  {partners.map((partner, index) => (
                    <motion.article
                      key={partner.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-gray-600/20 hover:border-green-400/30 transition-all duration-300 cursor-pointer"
                      onClick={() => setSelectedPartner(partner)}
                    >
                      <header className="flex items-start gap-4 mb-4">
                        <figure className="relative">
                          <aside className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                            {partner.name.split(' ').map(n => n[0]).join('')}
                          </aside>
                          {partner.verified && (
                            <aside className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white" />
                          )}
                          {partner.online && (
                            <aside className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                              <aside className="w-2 h-2 bg-white rounded-full animate-pulse" />
                            </aside>
                          )}
                        </figure>
                        {/* Partner details remain the same */}
                      </header>
                    </motion.article>
                  ))}
                </section>
              </section>
            )}

            {/* AI Guidance Tab */}
            {activeTab === 'ai-guidance' && (
              <section className="space-y-8">
                <header className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                    <Brain className="w-8 h-8 text-purple-400" />
                    AI-Powered Immigration Guidance
                  </h3>
                  <p className="text-purple-200 max-w-3xl mx-auto">
                    Receive personalized, real-time guidance powered by advanced AI algorithms and immigration expertise
                  </p>
                </header>

                {/* AI Guidance Cards */}
                <section className="space-y-4">
                  {aiGuidance.map((guidance, index) => (
                    <motion.article
                      key={guidance.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className={`rounded-2xl p-6 border ${getPriorityColor(guidance.priority)}`}
                    >
                      {/* Guidance content remains the same */}
                    </motion.article>
                  ))}
                </section>
              </section>
            )}

            {/* Gamification Tab */}
            {activeTab === 'gamification' && (
              <section className="space-y-8">
                <header className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                    <Trophy className="w-8 h-8 text-yellow-400" />
                    Casino-Level Immigration Learning
                  </h3>
                  <p className="text-purple-200 max-w-3xl mx-auto">
                    Master immigration knowledge through engaging games and challenges with real rewards
                  </p>
                </header>

                {/* User Stats */}
                <section className="grid md:grid-cols-4 gap-6 mb-8">
                  <article className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-2xl p-6 border border-yellow-400/20 text-center">
                    <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <aside className="text-2xl font-bold text-yellow-400 mb-1">Level {userProgress.level}</aside>
                    <aside className="text-yellow-200 text-sm">Immigration Expert</aside>
                  </article>
                  <article className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-2xl p-6 border border-purple-400/20 text-center">
                    <Star className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <aside className="text-2xl font-bold text-purple-400 mb-1">{userProgress.totalPoints.toLocaleString()}</aside>
                    <aside className="text-purple-200 text-sm">Total Points</aside>
                  </article>
                  <article className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-2xl p-6 border border-green-400/20 text-center">
                    <Award className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <aside className="text-2xl font-bold text-green-400 mb-1">{userProgress.badges}</aside>
                    <aside className="text-green-200 text-sm">Badges Earned</aside>
                  </article>
                  <article className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-2xl p-6 border border-blue-400/20 text-center">
                    <Zap className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <aside className="text-2xl font-bold text-blue-400 mb-1">{userProgress.streak}</aside>
                    <aside className="text-blue-200 text-sm">Day Streak</aside>
                  </article>
                </section>

                {/* Game Elements */}
                <section className="grid md:grid-cols-2 gap-6">
                  {gameElements.map((game, index) => (
                    <motion.article
                      key={game.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className={`rounded-2xl p-6 border transition-all duration-300 ${
                        game.unlocked 
                          ? 'bg-gradient-to-br from-yellow-800/30 to-orange-800/30 border-yellow-400/20 hover:scale-105 cursor-pointer' 
                          : 'bg-gradient-to-br from-gray-800/30 to-gray-900/30 border-gray-600/20 opacity-60'
                      }`}
                    >
                      <header className="flex items-start gap-4 mb-4">
                        <aside className={`text-4xl ${game.unlocked ? '' : 'grayscale'}`}>
                          {game.badge}
                        </aside>
                        <section className="flex-1">
                          <header className="flex items-center justify-between mb-2">
                            <h4 className="text-lg font-bold text-white">{game.name}</h4>
                            <aside className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400" />
                              <span className="text-yellow-400 font-bold">{game.points}</span>
                            </aside>
                          </header>
                          <p className="text-purple-200 text-sm mb-3">{game.description}</p>
                          <p className="text-gray-400 text-xs mb-4">{game.requirement}</p>
                        </section>
                      </header>

                      {game.unlocked && (
                        <section className="mb-4">
                          <header className="flex items-center justify-between mb-2">
                            <span className="text-white text-sm">Progress</span>
                            <span className="text-yellow-400 text-sm font-medium">{game.progress}%</span>
                          </header>
                          <aside className="w-full bg-gray-700 rounded-full h-2">
                            <aside 
                              className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${game.progress}%` }}
                            />
                          </aside>
                        </section>
                      )}

                      <button 
                        className={`w-full font-medium py-3 px-6 rounded-xl transition-all duration-300 ${
                          game.unlocked
                            ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white'
                            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        }`}
                        disabled={!game.unlocked}
                      >
                        {game.unlocked ? 'Play Game' : 'Locked'}
                      </button>
                    </motion.article>
                  ))}
                </section>
              </section>
            )}
          </main>
        </motion.article>
      </main>
    </section>
  );
};

export default TravelCompanionApp;