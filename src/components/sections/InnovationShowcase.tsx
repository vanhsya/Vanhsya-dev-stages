'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, 
  Brain, 
  Shield, 
  Users, 
  Eye, 
  Star,
  Zap,
  TrendingUp,
  DollarSign,
  Globe,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Rocket,
  Lock,
  Heart,
  Coins
} from 'lucide-react';

interface Innovation {
  id: number;
  name: string;
  tagline: string;
  description: string;
  phase: number;
  status: 'live' | 'development' | 'planned';
  impact: 'Revolutionary' | 'High' | 'Medium';
  revenue: string;
  icon: React.ReactNode;
  color: string;
  features: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  demoAvailable: boolean;
}

const innovations: Innovation[] = [
  {
    id: 1,
    name: "Visa Success Predictor",
    tagline: "Know your odds before you apply",
    description: "AI analyzes your documents and provides precise approval odds with personalized improvement recommendations. Eliminates uncertainty and builds instant trust.",
    phase: 1,
    status: 'development',
    impact: 'Revolutionary',
    revenue: "$99-299/prediction",
    icon: <Target className="w-6 h-6" />,
    color: "from-blue-500 to-cyan-500",
    features: [
      "95%+ accuracy rate",
      "Real-time document analysis", 
      "Personalized recommendations",
      "Success probability scoring"
    ],
    metrics: [
      { label: "Accuracy", value: "95%" },
      { label: "Processing Time", value: "< 5 min" },
      { label: "Success Rate Boost", value: "40%" }
    ],
    demoAvailable: true
  },
  {
    id: 2,
    name: "Rejection Repair Lab",
    tagline: "Turn rejection into approval",
    description: "AI reads rejection letters and generates comprehensive recovery strategies. Transforms despair into hope with actionable next steps.",
    phase: 1,
    status: 'development',
    impact: 'Revolutionary',
    revenue: "$499-1999/repair",
    icon: <Heart className="w-6 h-6" />,
    color: "from-red-500 to-pink-500",
    features: [
      "Rejection letter analysis",
      "Custom recovery plans",
      "Timeline optimization",
      "Success tracking"
    ],
    metrics: [
      { label: "Recovery Rate", value: "78%" },
      { label: "Avg. Time Saved", value: "6 months" },
      { label: "Client Satisfaction", value: "96%" }
    ],
    demoAvailable: true
  },
  {
    id: 3,
    name: "Global Compliance AI",
    tagline: "Always ahead of the rules",
    description: "Real-time monitoring of visa law changes across 100+ countries. Keeps VANHSYA and clients future-proof with instant updates.",
    phase: 1,
    status: 'live',
    impact: 'High',
    revenue: "$50K/year enterprise",
    icon: <Globe className="w-6 h-6" />,
    color: "from-green-500 to-emerald-500",
    features: [
      "100+ country coverage",
      "Real-time law updates",
      "Compliance alerts",
      "Policy change predictions"
    ],
    metrics: [
      { label: "Countries Covered", value: "100+" },
      { label: "Update Speed", value: "< 1 hour" },
      { label: "Accuracy", value: "99.8%" }
    ],
    demoAvailable: false
  },
  {
    id: 4,
    name: "Immigration Blockchain Ledger",
    tagline: "Tamper-proof document security",
    description: "Ethereum-based document verification and storage system. Eliminates fraud, fake agents, and lost files with immutable records.",
    phase: 2,
    status: 'planned',
    impact: 'Revolutionary',
    revenue: "$0.50/verification",
    icon: <Shield className="w-6 h-6" />,
    color: "from-purple-500 to-indigo-500",
    features: [
      "Blockchain verification",
      "Immutable document storage",
      "Instant verification",
      "Government integration ready"
    ],
    metrics: [
      { label: "Security Level", value: "Military Grade" },
      { label: "Verification Time", value: "< 1 sec" },
      { label: "Fraud Reduction", value: "99.9%" }
    ],
    demoAvailable: false
  },
  {
    id: 5,
    name: "AI Embassy Simulator",
    tagline: "Practice makes perfect",
    description: "VR/AR interview simulation with AI-powered embassy officers. Dramatically boosts approval rates through realistic practice sessions.",
    phase: 2,
    status: 'planned',
    impact: 'Revolutionary',
    revenue: "$199-999/session",
    icon: <Eye className="w-6 h-6" />,
    color: "from-orange-500 to-red-500",
    features: [
      "VR/AR simulation",
      "AI-powered officers",
      "Real-time feedback",
      "Success rate tracking"
    ],
    metrics: [
      { label: "Success Rate Boost", value: "60%" },
      { label: "Confidence Increase", value: "85%" },
      { label: "Practice Sessions", value: "Unlimited" }
    ],
    demoAvailable: false
  },
  {
    id: 6,
    name: "Migration Reputation Score",
    tagline: "Your immigration credit score",
    description: "Blockchain-based trust score for immigration processes. Could become industry standard adopted by governments worldwide.",
    phase: 2,
    status: 'planned',
    impact: 'Revolutionary',
    revenue: "$29/month individual",
    icon: <Star className="w-6 h-6" />,
    color: "from-yellow-500 to-orange-500",
    features: [
      "Blockchain-based scoring",
      "Government recognition",
      "Credit-like system",
      "Global acceptance"
    ],
    metrics: [
      { label: "Score Range", value: "300-850" },
      { label: "Update Frequency", value: "Real-time" },
      { label: "Global Recognition", value: "50+ countries" }
    ],
    demoAvailable: false
  },
  {
    id: 7,
    name: "Family Migration Vault",
    tagline: "Journey together, succeed together",
    description: "Secure family dashboard for coordinated migration. Transforms individual stress into a shared family adventure with unified timelines.",
    phase: 3,
    status: 'planned',
    impact: 'High',
    revenue: "$99-499/month",
    icon: <Users className="w-6 h-6" />,
    color: "from-teal-500 to-green-500",
    features: [
      "Family dashboard",
      "Shared timelines",
      "Document coordination",
      "Progress tracking"
    ],
    metrics: [
      { label: "Family Success Rate", value: "92%" },
      { label: "Coordination Efficiency", value: "3x faster" },
      { label: "Stress Reduction", value: "70%" }
    ],
    demoAvailable: false
  },
  {
    id: 8,
    name: "Pre-Immigration Digital Twin",
    tagline: "See your future before you live it",
    description: "AI simulation of your first 6 months abroad. Removes fear of the unknown through detailed life planning and cost projections.",
    phase: 3,
    status: 'planned',
    impact: 'Revolutionary',
    revenue: "$1999-5999/simulation",
    icon: <Brain className="w-6 h-6" />,
    color: "from-cyan-500 to-blue-500",
    features: [
      "6-month life simulation",
      "Cost projections",
      "Housing recommendations",
      "Income opportunities"
    ],
    metrics: [
      { label: "Accuracy", value: "87%" },
      { label: "Preparation Time", value: "6 months" },
      { label: "Success Rate", value: "94%" }
    ],
    demoAvailable: false
  },
  {
    id: 9,
    name: "Immigration Skill Bridge",
    tagline: "Arrive ready for success",
    description: "AI-powered skill assessment and certification pathways. Teaches skills needed in destination country with job placement connections.",
    phase: 3,
    status: 'planned',
    impact: 'High',
    revenue: "$299-1999 + 10% fees",
    icon: <TrendingUp className="w-6 h-6" />,
    color: "from-indigo-500 to-purple-500",
    features: [
      "Skill gap analysis",
      "Certification pathways",
      "Job placement network",
      "Success tracking"
    ],
    metrics: [
      { label: "Job Placement Rate", value: "89%" },
      { label: "Skill Improvement", value: "300%" },
      { label: "Income Increase", value: "150%" }
    ],
    demoAvailable: false
  },
  {
    id: 10,
    name: "Migration Finance Hub",
    tagline: "Your complete financial ecosystem",
    description: "Cryptocurrency wallet, DeFi lending, and currency exchange. Eliminates greedy middlemen and builds VANHSYA's financial monopoly.",
    phase: 4,
    status: 'planned',
    impact: 'Revolutionary',
    revenue: "1-3% transaction fees",
    icon: <Coins className="w-6 h-6" />,
    color: "from-amber-500 to-yellow-500",
    features: [
      "Crypto wallet integration",
      "DeFi lending platform",
      "Currency exchange",
      "Financial planning tools"
    ],
    metrics: [
      { label: "Transaction Volume", value: "$100M+" },
      { label: "Cost Savings", value: "60%" },
      { label: "Processing Speed", value: "< 10 sec" }
    ],
    demoAvailable: false
  }
];

const phaseColors = {
  1: "from-blue-500 to-cyan-500",
  2: "from-purple-500 to-pink-500", 
  3: "from-green-500 to-emerald-500",
  4: "from-orange-500 to-red-500"
};

const statusColors = {
  live: "bg-green-500",
  development: "bg-yellow-500",
  planned: "bg-gray-500"
};

const impactColors = {
  Revolutionary: "bg-red-500/20 text-red-400 border-red-500/30",
  High: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Medium: "bg-blue-500/20 text-blue-400 border-blue-500/30"
};

interface InnovationShowcaseProps {
  className?: string;
  showPhaseFilter?: boolean;
  compact?: boolean;
}

export default function InnovationShowcase({ 
  className = "", 
  showPhaseFilter = true,
  compact = false 
}: InnovationShowcaseProps) {
  const [selectedPhase, setSelectedPhase] = useState<number | 'all'>('all');
  const [selectedInnovation, setSelectedInnovation] = useState<Innovation | null>(null);

  const filteredInnovations = selectedPhase === 'all' 
    ? innovations 
    : innovations.filter(innovation => innovation.phase === selectedPhase);

  const phases = [
    { id: 'all', name: 'All Innovations', count: innovations.length },
    { id: 1, name: 'Phase 1: Foundation', count: innovations.filter(i => i.phase === 1).length },
    { id: 2, name: 'Phase 2: Differentiation', count: innovations.filter(i => i.phase === 2).length },
    { id: 3, name: 'Phase 3: Human Layer', count: innovations.filter(i => i.phase === 3).length },
    { id: 4, name: 'Phase 4: Expansion', count: innovations.filter(i => i.phase === 4).length }
  ];

  if (compact) {
    return (
      <div className={`${className}`}>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {innovations.slice(0, 5).map((innovation, index) => (
            <motion.div
              key={innovation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${innovation.color} p-4 rounded-xl text-white text-center`}
            >
              <div className="mb-2">{innovation.icon}</div>
              <div className="text-sm font-semibold">{innovation.name}</div>
              <div className="text-xs opacity-80 mt-1">{innovation.tagline}</div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`${className}`}>
      {/* Header */}
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Revolutionary
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {" "}Innovations
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-300 max-w-3xl mx-auto"
        >
          10 flagship features that will transform the immigration industry forever
        </motion.p>
      </div>

      {/* Phase Filter */}
      {showPhaseFilter && (
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {phases.map((phase) => (
            <motion.button
              key={phase.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedPhase(phase.id as number | 'all')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                selectedPhase === phase.id
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {phase.name}
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                {phase.count}
              </span>
            </motion.button>
          ))}
        </div>
      )}

      {/* Innovation Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <AnimatePresence>
          {filteredInnovations.map((innovation, index) => (
            <motion.div
              key={innovation.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 cursor-pointer group hover:bg-white/15 transition-all"
              onClick={() => setSelectedInnovation(innovation)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${innovation.color}`}>
                  {innovation.icon}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className={`w-3 h-3 rounded-full ${statusColors[innovation.status]}`} />
                  <div className={`px-2 py-1 rounded-full text-xs font-semibold border ${impactColors[innovation.impact]}`}>
                    {innovation.impact}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="mb-4">
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                  {innovation.name}
                </h3>
                <p className="text-sm text-blue-400 mb-2">
                  {innovation.tagline}
                </p>
                <p className="text-sm text-gray-300 line-clamp-3">
                  {innovation.description}
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-400">
                  Phase {innovation.phase}
                </div>
                <div className="text-sm font-semibold text-green-400">
                  {innovation.revenue}
                </div>
              </div>

              {/* Demo Badge */}
              {innovation.demoAvailable && (
                <div className="mt-3 inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-semibold">
                  <Sparkles className="w-3 h-3" />
                  Demo Available
                </div>
              )}

              {/* Hover Arrow */}
              <div className="mt-4 flex items-center text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm">Learn More</span>
                <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Innovation Detail Modal */}
      <AnimatePresence>
        {selectedInnovation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedInnovation(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 rounded-2xl p-8 max-w-4xl max-h-[80vh] overflow-y-auto border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-xl bg-gradient-to-r ${selectedInnovation.color}`}>
                    {selectedInnovation.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {selectedInnovation.name}
                    </h3>
                    <p className="text-blue-400 mb-2">
                      {selectedInnovation.tagline}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className={`px-3 py-1 rounded-full text-sm font-semibold border ${impactColors[selectedInnovation.impact]}`}>
                        {selectedInnovation.impact} Impact
                      </div>
                      <div className="text-sm text-gray-400">
                        Phase {selectedInnovation.phase}
                      </div>
                      <div className={`w-2 h-2 rounded-full ${statusColors[selectedInnovation.status]}`} />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedInnovation(null)}
                  className="text-gray-400 hover:text-white transition-colors text-2xl"
                >
                  &times;
                </button>
              </div>

              {/* Content Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Description & Features */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Overview</h4>
                  <p className="text-gray-300 mb-6">
                    {selectedInnovation.description}
                  </p>
                  
                  <h4 className="text-lg font-semibold text-white mb-3">Key Features</h4>
                  <div className="space-y-2">
                    {selectedInnovation.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-300">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics & Revenue */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Key Metrics</h4>
                  <div className="grid grid-cols-1 gap-3 mb-6">
                    {selectedInnovation.metrics.map((metric, index) => (
                      <div key={index} className="bg-white/5 rounded-lg p-3">
                        <div className="text-sm text-gray-400 mb-1">{metric.label}</div>
                        <div className="text-xl font-bold text-white">{metric.value}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg p-4 border border-green-500/30">
                    <div className="text-sm text-green-400 mb-1">Revenue Model</div>
                    <div className="text-lg font-bold text-white">{selectedInnovation.revenue}</div>
                  </div>

                  {selectedInnovation.demoAvailable && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full mt-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                    >
                      <Rocket className="w-5 h-5" />
                      Try Demo
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}