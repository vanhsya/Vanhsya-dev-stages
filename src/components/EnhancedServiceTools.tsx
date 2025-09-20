'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calculator,
  FileText,
  Shield,
  Users,
  Globe,
  Zap,
  Award,
  BookOpen,
  Phone,
  MessageCircle,
  Search,
  Filter,
  Star,
  ArrowRight,
  CheckCircle,
  Clock,
  TrendingUp,
  Sparkles,
  Target,
  Briefcase
} from 'lucide-react';
import Link from 'next/link';

interface ServiceTool {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  category: 'assessment' | 'documentation' | 'consultation' | 'tracking' | 'premium';
  popularity: number;
  estimatedTime: string;
  features: string[];
  badge?: string;
  isNew?: boolean;
  isPremium?: boolean;
}

const serviceTools: ServiceTool[] = [
  {
    id: 'immigration-calculator',
    title: 'AI Immigration Calculator',
    description: 'Get instant eligibility assessment for multiple countries with our advanced AI algorithm',
    icon: Calculator,
    href: '/ai-tools/immigration-calculator',
    category: 'assessment',
    popularity: 95,
    estimatedTime: '5 min',
    features: ['Multi-country analysis', 'Real-time scoring', 'Detailed recommendations'],
    badge: 'Most Popular',
    isNew: false,
    isPremium: false
  },
  {
    id: 'document-wizard',
    title: 'Smart Document Wizard',
    description: 'AI-powered document preparation and verification system for all visa types',
    icon: FileText,
    href: '/ai-tools/document-wizard',
    category: 'documentation',
    popularity: 88,
    estimatedTime: '10 min',
    features: ['Auto-completion', 'Error detection', 'Format validation'],
    isNew: true,
    isPremium: false
  },
  {
    id: 'scam-detector',
    title: 'Immigration Scam Detector',
    description: 'Protect yourself from fraudulent immigration services with our AI detection system',
    icon: Shield,
    href: '/ai-tools/scam-detector',
    category: 'premium',
    popularity: 92,
    estimatedTime: '3 min',
    features: ['Real-time verification', 'Database cross-check', 'Risk assessment'],
    badge: 'Security',
    isPremium: true
  },
  {
    id: 'consultation-booking',
    title: 'Expert Consultation',
    description: 'Book one-on-one sessions with certified immigration consultants',
    icon: Users,
    href: '/consultation',
    category: 'consultation',
    popularity: 85,
    estimatedTime: '2 min',
    features: ['Instant booking', 'Video calls', 'Follow-up support'],
    isPremium: false
  },
  {
    id: 'visa-tracker',
    title: 'Application Tracker',
    description: 'Track your visa application status across multiple government portals',
    icon: Search,
    href: '/tools/visa-tracker',
    category: 'tracking',
    popularity: 78,
    estimatedTime: '1 min',
    features: ['Multi-portal sync', 'Status notifications', 'Timeline view'],
    isPremium: false
  },
  {
    id: 'country-explorer',
    title: 'Interactive Country Explorer',
    description: 'Explore immigration opportunities across 50+ countries with detailed insights',
    icon: Globe,
    href: '/countries',
    category: 'assessment',
    popularity: 90,
    estimatedTime: '8 min',
    features: ['Interactive maps', 'Cost calculator', 'Lifestyle insights'],
    isPremium: false
  },
  {
    id: 'success-predictor',
    title: 'Success Probability AI',
    description: 'Advanced AI model predicting your immigration success rate with 94% accuracy',
    icon: TrendingUp,
    href: '/ai-tools/success-predictor',
    category: 'premium',
    popularity: 96,
    estimatedTime: '7 min',
    features: ['ML predictions', 'Success factors', 'Improvement tips'],
    badge: 'AI Powered',
    isNew: true,
    isPremium: true
  },
  {
    id: 'job-matcher',
    title: 'Global Job Matcher',
    description: 'Find immigration-friendly job opportunities that sponsor work visas',
    icon: Briefcase,
    href: '/tools/job-matcher',
    category: 'premium',
    popularity: 87,
    estimatedTime: '12 min',
    features: ['Skill matching', 'Salary insights', 'Visa sponsorship'],
    isNew: true,
    isPremium: true
  }
];

const categories = [
  { id: 'all', label: 'All Tools', icon: Sparkles },
  { id: 'assessment', label: 'Assessment', icon: Target },
  { id: 'documentation', label: 'Documentation', icon: FileText },
  { id: 'consultation', label: 'Consultation', icon: Users },
  { id: 'tracking', label: 'Tracking', icon: Search },
  { id: 'premium', label: 'Premium', icon: Star }
];

export default function EnhancedServiceTools() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popularity' | 'name' | 'time'>('popularity');
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  const filteredTools = serviceTools
    .filter(tool => {
      const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
      const matchesSearch = tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           tool.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          return b.popularity - a.popularity;
        case 'name':
          return a.title.localeCompare(b.title);
        case 'time':
          return parseInt(a.estimatedTime) - parseInt(b.estimatedTime);
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-purple-950/20 to-neutral-900 py-20">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-6 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-purple-300 text-sm font-medium">Enhanced Service Tools</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent mb-6">
            AI-Powered Immigration Tools
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Experience the future of immigration services with our comprehensive suite of AI-powered tools, 
            designed to streamline your journey to global mobility.
          </p>
        </motion.div>

        {/* Search and Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              {/* Search Bar */}
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tools by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                />
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'popularity' | 'name' | 'time')}
                  title="Sort tools by criteria"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                >
                  <option value="popularity">Most Popular</option>
                  <option value="name">Alphabetical</option>
                  <option value="time">Fastest First</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Tools Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tool, index) => {
              const Icon = tool.icon;
              
              return (
                <motion.div
                  key={tool.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  onHoverStart={() => setHoveredTool(tool.id)}
                  onHoverEnd={() => setHoveredTool(null)}
                  className="group"
                >
                  <Link href={tool.href}>
                    <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 h-full transition-all duration-300 hover:bg-white/10 hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2">
                      {/* Premium Badge */}
                      {tool.isPremium && (
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                          PREMIUM
                        </div>
                      )}

                      {/* New Badge */}
                      {tool.isNew && (
                        <div className="absolute -top-2 -left-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                          NEW
                        </div>
                      )}

                      {/* Tool Badge */}
                      {tool.badge && (
                        <div className="absolute top-4 right-4 bg-purple-500/20 text-purple-300 text-xs font-medium px-2 py-1 rounded-full">
                          {tool.badge}
                        </div>
                      )}

                      {/* Icon */}
                      <div className="mb-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          tool.isPremium 
                            ? 'bg-gradient-to-br from-yellow-400/20 to-orange-500/20 border border-yellow-400/30'
                            : 'bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/30'
                        }`}>
                          <Icon className={`w-6 h-6 ${
                            tool.isPremium ? 'text-yellow-400' : 'text-purple-400'
                          }`} />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
                          {tool.title}
                        </h3>
                        
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {tool.description}
                        </p>

                        {/* Stats */}
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {tool.estimatedTime}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-400" />
                            {tool.popularity}%
                          </div>
                        </div>

                        {/* Features */}
                        <div className="space-y-1">
                          {tool.features.slice(0, 2).map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-gray-400">
                              <CheckCircle className="w-3 h-3 text-green-400" />
                              {feature}
                            </div>
                          ))}
                        </div>

                        {/* Action Button */}
                        <div className="pt-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className={`font-medium ${
                              tool.isPremium ? 'text-yellow-400' : 'text-purple-400'
                            }`}>
                              {tool.isPremium ? 'Premium Tool' : 'Free Tool'}
                            </span>
                            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                          </div>
                        </div>
                      </div>

                      {/* Hover Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        animate={{
                          background: hoveredTool === tool.id 
                            ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(6, 182, 212, 0.1))'
                            : 'transparent'
                        }}
                      />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* No Results */}
        {filteredTools.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No tools found</h3>
            <p className="text-gray-400">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 border border-purple-500/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Need Personalized Assistance?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Our AI tools are powerful, but sometimes you need human expertise. 
              Book a consultation with our certified immigration experts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/consultation"
                className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl font-medium transition-all hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Book Consultation
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3 rounded-xl font-medium transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                Live Chat Support
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}