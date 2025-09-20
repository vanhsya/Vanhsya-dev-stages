'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, 
  Brain, 
  Users, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  Star,
  TrendingUp,
  Zap,
  ArrowRight,
  Calendar,
  DollarSign as Investment
} from 'lucide-react';

interface TimelinePhase {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  investment: string;
  revenue: string;
  status: 'completed' | 'in-progress' | 'planned';
  progress: number;
  color: string;
  icon: React.ReactNode;
  features: string[];
  keyMetrics: {
    label: string;
    value: string;
  }[];
}

const timelinePhases: TimelinePhase[] = [
  {
    id: 1,
    title: "Foundation",
    subtitle: "Trust + Efficiency",
    duration: "Months 1-12",
    investment: "$500K - $1M",
    revenue: "$2M - $5M",
    status: 'in-progress',
    progress: 65,
    color: "from-blue-500 to-cyan-500",
    icon: <Target className="w-5 h-5" />,
    features: [
      "Visa Success Predictor™",
      "Rejection Repair Lab™", 
      "Global Compliance AI™"
    ],
    keyMetrics: [
      { label: "Target Users", value: "10K+" },
      { label: "Success Rate", value: "95%" },
      { label: "Time to Market", value: "6 months" }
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
    progress: 0,
    color: "from-purple-500 to-pink-500",
    icon: <Brain className="w-5 h-5" />,
    features: [
      "Immigration Blockchain Ledger™",
      "AI Embassy Simulator™",
      "Migration Reputation Score™"
    ],
    keyMetrics: [
      { label: "Target Users", value: "50K+" },
      { label: "Market Share", value: "15%" },
      { label: "Partnerships", value: "25+" }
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
    progress: 0,
    color: "from-green-500 to-emerald-500",
    icon: <Users className="w-5 h-5" />,
    features: [
      "Family Migration Vault™",
      "Pre-Immigration Digital Twin™",
      "Immigration Skill Bridge™"
    ],
    keyMetrics: [
      { label: "Target Users", value: "100K+" },
      { label: "Premium Tier", value: "30%" },
      { label: "Retention Rate", value: "85%" }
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
    progress: 0,
    color: "from-orange-500 to-red-500",
    icon: <DollarSign className="w-5 h-5" />,
    features: [
      "Migration Finance Hub™",
      "Vanhsya Coin Ecosystem",
      "Global Partnership Network"
    ],
    keyMetrics: [
      { label: "Target Users", value: "500K+" },
      { label: "Market Cap", value: "$1B+" },
      { label: "Countries", value: "100+" }
    ]
  }
];

interface PhaseTimelineProps {
  className?: string;
  showProgress?: boolean;
  interactive?: boolean;
  compact?: boolean;
}

export default function PhaseTimeline({ 
  className = "", 
  showProgress = true, 
  interactive = true,
  compact = false 
}: PhaseTimelineProps) {
  const [selectedPhase, setSelectedPhase] = useState<number>(1);
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);

  const currentPhase = timelinePhases.find(p => p.id === selectedPhase);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <Calendar className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'in-progress':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  if (compact) {
    return (
      <div className={`${className}`}>
        <div className="flex flex-wrap gap-2 justify-center">
          {timelinePhases.map((phase, index) => (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative px-4 py-2 rounded-lg bg-gradient-to-r ${phase.color} text-white text-sm font-semibold flex items-center gap-2`}
            >
              {phase.icon}
              Phase {phase.id}
              {showProgress && phase.progress > 0 && (
                <div className="ml-2 w-8 h-1 bg-white/30 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white transition-all duration-1000"
                    style={{ width: `${phase.progress}%` }}
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`${className}`}>
      {/* Timeline Navigation */}
      <div className="relative">
        {/* Connection Line */}
        <div className="absolute top-8 left-8 right-8 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 via-green-500 to-orange-500 opacity-30" />
        
        {/* Phase Nodes */}
        <div className="flex justify-between items-start relative z-10">
          {timelinePhases.map((phase, index) => (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              className="flex flex-col items-center cursor-pointer group"
              onClick={() => interactive && setSelectedPhase(phase.id)}
              onMouseEnter={() => interactive && setHoveredPhase(phase.id)}
              onMouseLeave={() => interactive && setHoveredPhase(null)}
            >
              {/* Phase Node */}
              <motion.div
                whileHover={interactive ? { scale: 1.1 } : {}}
                whileTap={interactive ? { scale: 0.95 } : {}}
                className={`w-16 h-16 rounded-full bg-gradient-to-r ${phase.color} flex items-center justify-center text-white shadow-lg relative ${
                  selectedPhase === phase.id ? 'ring-4 ring-white/30' : ''
                } ${interactive ? 'hover:shadow-xl transition-all' : ''}`}
              >
                {phase.icon}
                
                {/* Status Indicator */}
                <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full ${getStatusColor(phase.status)} border-2 border-white`} />
                
                {/* Progress Ring */}
                {showProgress && phase.progress > 0 && (
                  <svg className="absolute inset-0 w-16 h-16 transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="30"
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth="2"
                      fill="none"
                    />
                    <motion.circle
                      cx="32"
                      cy="32"
                      r="30"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 30}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 30 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 30 * (1 - phase.progress / 100) }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                    />
                  </svg>
                )}
              </motion.div>
              
              {/* Phase Info */}
              <div className="mt-4 text-center">
                <div className="text-sm font-semibold text-white mb-1">
                  Phase {phase.id}
                </div>
                <div className="text-xs text-gray-300 mb-1">
                  {phase.title}
                </div>
                <div className="text-xs text-gray-400">
                  {phase.duration}
                </div>
                {showProgress && phase.progress > 0 && (
                  <div className="text-xs text-green-400 mt-1">
                    {phase.progress}% Complete
                  </div>
                )}
              </div>
              
              {/* Hover Tooltip */}
              <AnimatePresence>
                {interactive && hoveredPhase === phase.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-slate-800 rounded-lg p-3 shadow-xl border border-white/20 z-20 min-w-48"
                  >
                    <div className="text-sm font-semibold text-white mb-1">
                      {phase.subtitle}
                    </div>
                    <div className="text-xs text-gray-300 mb-2">
                      Investment: {phase.investment}
                    </div>
                    <div className="text-xs text-green-400">
                      Revenue: {phase.revenue}
                    </div>
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-slate-800 rotate-45 border-l border-t border-white/20" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Phase Details */}
      {interactive && currentPhase && (
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedPhase}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mt-12 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
          >
            <div className="grid md:grid-cols-3 gap-6">
              {/* Phase Overview */}
              <div className="md:col-span-2">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${currentPhase.color} text-white font-semibold mb-4`}>
                  {currentPhase.icon}
                  Phase {currentPhase.id}: {currentPhase.title}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">
                  {currentPhase.subtitle}
                </h3>
                
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-300">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {currentPhase.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    {getStatusIcon(currentPhase.status)}
                    {currentPhase.status.replace('-', ' ').toUpperCase()}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs text-gray-400 mb-1">Investment</div>
                    <div className="text-sm font-semibold text-white">{currentPhase.investment}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3">
                    <div className="text-xs text-gray-400 mb-1">Expected Revenue</div>
                    <div className="text-sm font-semibold text-white">{currentPhase.revenue}</div>
                  </div>
                </div>
                
                {/* Features */}
                <div>
                  <h4 className="text-sm font-semibold text-white mb-2">Key Features</h4>
                  <div className="space-y-2">
                    {currentPhase.features.map((feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-2 text-sm text-gray-300"
                      >
                        <Zap className="w-3 h-3 text-blue-400" />
                        {feature}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Key Metrics */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-3">Key Metrics</h4>
                <div className="space-y-3">
                  {currentPhase.keyMetrics.map((metric, index) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white/5 rounded-lg p-3"
                    >
                      <div className="text-xs text-gray-400 mb-1">{metric.label}</div>
                      <div className="text-lg font-bold text-white">{metric.value}</div>
                    </motion.div>
                  ))}
                </div>
                
                {/* Progress Bar */}
                {showProgress && currentPhase.progress > 0 && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                      <span>Progress</span>
                      <span>{currentPhase.progress}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${currentPhase.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${currentPhase.progress}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}