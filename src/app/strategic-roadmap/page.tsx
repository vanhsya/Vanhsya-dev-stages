'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, 
  Rocket, 
  Brain, 
  Shield, 
  Users, 
  DollarSign, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  Star,
  ArrowRight,
  Download,
  Eye,
  Zap
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import InnovationShowcase from '@/components/sections/InnovationShowcase';

interface Phase {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  investment: string;
  revenue: string;
  status: 'completed' | 'in-progress' | 'planned';
  features: Feature[];
  color: string;
  icon: React.ReactNode;
}

interface Feature {
  name: string;
  description: string;
  revenue: string;
  priority: number;
  impact: 'High' | 'Medium' | 'Low';
}

const phases: Phase[] = [
  {
    id: 1,
    title: "Foundation",
    subtitle: "Trust + Efficiency",
    duration: "Months 1-12",
    investment: "$500K - $1M",
    revenue: "$2M - $5M",
    status: 'in-progress',
    color: "from-blue-500 to-cyan-500",
    icon: <Target className="w-6 h-6" />,
    features: [
      {
        name: "Visa Success Predictor™",
        description: "AI analyzes documents and provides approval odds with improvement recommendations",
        revenue: "$99-299/prediction",
        priority: 5,
        impact: "High"
      },
      {
        name: "Rejection Repair Lab™",
        description: "AI reads rejection letters and generates personalized recovery strategies",
        revenue: "$499-1999/repair",
        priority: 5,
        impact: "High"
      },
      {
        name: "Global Compliance AI™",
        description: "Real-time monitoring of visa law changes across 100+ countries",
        revenue: "$50K/year enterprise",
        priority: 4,
        impact: "Medium"
      }
    ]
  },
  {
    id: 2,
    title: "Differentiation",
    subtitle: "Industry Firsts",
    duration: "Months 12-24",
    investment: "$2M - $5M",
    revenue: "$10M - $25M",
    status: 'planned',
    color: "from-purple-500 to-pink-500",
    icon: <Brain className="w-6 h-6" />,
    features: [
      {
        name: "Immigration Blockchain Ledger™",
        description: "Tamper-proof document storage and instant verification system",
        revenue: "$0.50/verification",
        priority: 4,
        impact: "High"
      },
      {
        name: "AI Embassy Simulator™",
        description: "VR/AR interview preparation with AI-powered embassy officers",
        revenue: "$199-999/session",
        priority: 5,
        impact: "High"
      },
      {
        name: "Migration Reputation Score™",
        description: "Blockchain-based trust score for immigration processes",
        revenue: "$29/month individual",
        priority: 4,
        impact: "Medium"
      }
    ]
  },
  {
    id: 3,
    title: "Human Layer",
    subtitle: "Luxury + Care",
    duration: "Months 24-36",
    investment: "$3M - $7M",
    revenue: "$25M - $50M",
    status: 'planned',
    color: "from-green-500 to-emerald-500",
    icon: <Users className="w-6 h-6" />,
    features: [
      {
        name: "Family Migration Vault™",
        description: "Secure family dashboard for coordinated migration journey",
        revenue: "$99-499/month",
        priority: 3,
        impact: "Medium"
      },
      {
        name: "Pre-Immigration Digital Twin™",
        description: "AI simulation of first 6 months abroad with detailed life planning",
        revenue: "$1999-5999/simulation",
        priority: 4,
        impact: "High"
      },
      {
        name: "Immigration Skill Bridge™",
        description: "AI-powered skill assessment and job placement services",
        revenue: "$299-1999 + 10% fees",
        priority: 4,
        impact: "High"
      }
    ]
  },
  {
    id: 4,
    title: "Expansion",
    subtitle: "Money + Ecosystem",
    duration: "Months 36-60",
    investment: "$10M - $20M",
    revenue: "$100M - $200M",
    status: 'planned',
    color: "from-orange-500 to-red-500",
    icon: <DollarSign className="w-6 h-6" />,
    features: [
      {
        name: "Migration Finance Hub™",
        description: "Complete financial ecosystem with crypto wallet and DeFi lending",
        revenue: "1-3% transaction fees",
        priority: 5,
        impact: "High"
      }
    ]
  }
];

const keyMetrics = [
  { label: "Market Size", value: "$15B+", icon: <TrendingUp className="w-5 h-5" /> },
  { label: "Expected ROI", value: "15-30x", icon: <Target className="w-5 h-5" /> },
  { label: "Time to Profitability", value: "18 months", icon: <Clock className="w-5 h-5" /> },
  { label: "Target Valuation", value: "$500M-1B", icon: <Star className="w-5 h-5" /> }
];

export default function StrategicRoadmap() {
  const [selectedPhase, setSelectedPhase] = useState<number>(1);
  const [showDetails, setShowDetails] = useState<boolean>(false);

  const currentPhase = phases.find(p => p.id === selectedPhase);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              VANHSYA
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}Strategic Masterplan
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
              The World's First AI-Driven, Blockchain-Secured Immigration Ecosystem
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                onClick={() => setShowDetails(!showDetails)}
              >
                <Eye className="w-5 h-5" />
                View Full Strategy
              </motion.button>
              <motion.a
                href="/VANHSYA_STRATEGIC_MASTERPLAN.md"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 hover:bg-white/20 transition-all border border-white/20"
              >
                <Download className="w-5 h-5" />
                Download Whitepaper
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {keyMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20"
              >
                <div className="flex justify-center mb-3 text-blue-400">
                  {metric.icon}
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {metric.value}
                </div>
                <div className="text-gray-300 text-sm">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Phase Timeline */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white text-center mb-12"
          >
            Strategic Implementation Phases
          </motion.h2>

          {/* Phase Selector */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {phases.map((phase) => (
              <motion.button
                key={phase.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedPhase(phase.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                  selectedPhase === phase.id
                    ? `bg-gradient-to-r ${phase.color} text-white shadow-lg`
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {phase.icon}
                Phase {phase.id}: {phase.title}
              </motion.button>
            ))}
          </div>

          {/* Phase Details */}
          <AnimatePresence mode="wait">
            {currentPhase && (
              <motion.div
                key={selectedPhase}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${currentPhase.color} text-white font-semibold mb-4`}>
                      {currentPhase.icon}
                      Phase {currentPhase.id}: {currentPhase.title}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {currentPhase.subtitle}
                    </h3>
                    <p className="text-gray-300 mb-6">
                      {currentPhase.duration}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-sm text-gray-400 mb-1">Investment</div>
                        <div className="text-lg font-semibold text-white">{currentPhase.investment}</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-sm text-gray-400 mb-1">Expected Revenue</div>
                        <div className="text-lg font-semibold text-white">{currentPhase.revenue}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <div className={`w-3 h-3 rounded-full ${
                        currentPhase.status === 'completed' ? 'bg-green-500' :
                        currentPhase.status === 'in-progress' ? 'bg-yellow-500' : 'bg-gray-500'
                      }`}></div>
                      <span className="text-gray-300 capitalize">{currentPhase.status.replace('-', ' ')}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-white mb-4">Key Features</h4>
                    <div className="space-y-4">
                      {currentPhase.features.map((feature, index) => (
                        <motion.div
                          key={feature.name}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-white/5 rounded-lg p-4 border border-white/10"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h5 className="font-semibold text-white">{feature.name}</h5>
                            <div className="flex items-center gap-1">
                              {[...Array(feature.priority)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-300 text-sm mb-2">{feature.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-green-400 font-semibold text-sm">{feature.revenue}</span>
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              feature.impact === 'High' ? 'bg-red-500/20 text-red-400' :
                              feature.impact === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-gray-500/20 text-gray-400'
                            }`}>
                              {feature.impact} Impact
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/30"
          >
            <Zap className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-white mb-4">
              The Tesla of Immigration
            </h3>
            <p className="text-xl text-gray-300 mb-6">
              VANHSYA will transform a $15 billion fragmented industry through revolutionary AI, 
              blockchain technology, and emotional intelligence. We're not just another immigration firm — 
              we're building the future of human migration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2"
              >
                Join the Revolution
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Detailed Strategy Modal */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowDetails(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 rounded-2xl p-8 max-w-4xl max-h-[80vh] overflow-y-auto border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Complete Strategic Overview</h3>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-6 text-gray-300">
                <div>
                  <h4 className="text-xl font-semibold text-white mb-3">Executive Summary</h4>
                  <p>
                    VANHSYA is positioned to become the Tesla of Immigration — transforming a $15 billion 
                    fragmented industry through revolutionary AI, blockchain technology, and emotional intelligence. 
                    Our systematic approach minimizes risk while maximizing return potential.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold text-white mb-3">Investment Highlights</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>First-mover advantage in AI immigration prediction</li>
                    <li>Massive market opportunity with minimal competition</li>
                    <li>Clear path to profitability within 18 months</li>
                    <li>Multiple exit opportunities through acquisition or IPO</li>
                    <li>Expected 15-30x ROI for early investors</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold text-white mb-3">Competitive Advantages</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>No AI-driven prediction tools exist in immigration industry</li>
                    <li>Blockchain security impossible to replicate quickly</li>
                    <li>End-to-end ecosystem vs. fragmented point solutions</li>
                    <li>Government partnership potential through compliance tools</li>
                    <li>Emotional intelligence built into every product</li>
                  </ul>
                </div>
                
                <div className="pt-4">
                  <motion.a
                    href="/VANHSYA_STRATEGIC_MASTERPLAN.md"
                    download
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    <Download className="w-5 h-5" />
                    Download Complete Whitepaper
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Innovation Showcase Section */}
      <InnovationShowcase />
    </div>
  );
}