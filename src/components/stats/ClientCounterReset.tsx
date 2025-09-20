'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  RotateCcw, 
  Users, 
  Globe, 
  Trophy, 
  Star, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  TrendingUp, 
  BarChart3, 
  Activity, 
  Calendar, 
  Clock, 
  Shield, 
  Award, 
  Target, 
  Zap, 
  Sparkles, 
  RefreshCw, 
  Database, 
  Server, 
  Eye, 
  EyeOff, 
  Lock, 
  Unlock, 
  Settings, 
  Bell, 
  AlertTriangle, 
  HelpCircle, 
  ExternalLink, 
  Download, 
  Upload, 
  Share2, 
  Copy, 
  Link, 
  Mail, 
  Phone, 
  MessageCircle, 
  Video, 
  Camera, 
  Mic, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  Search, 
  Filter, 
  SortAsc, 
  SortDesc, 
  Grid, 
  List, 
  Plus, 
  Minus, 
  X, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  ChevronRight, 
  ChevronDown, 
  MoreHorizontal
} from 'lucide-react';

interface ClientStats {
  totalClients: number;
  successfulCases: number;
  countriesServed: number;
  satisfactionRate: number;
  activeApplications: number;
  completedApplications: number;
  averageProcessingTime: number;
  consultationsCompleted: number;
  lastUpdated: Date;
  resetHistory: {
    date: Date;
    reason: string;
    previousStats: Partial<ClientStats>;
  }[];
}

interface CounterDisplayProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  suffix?: string;
  prefix?: string;
  isAnimating?: boolean;
}

interface CounterItem {
  id: string;
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  suffix?: string;
  prefix?: string;
}

const CounterDisplay: React.FC<CounterDisplayProps> = ({ 
  label, 
  value, 
  icon, 
  color, 
  suffix = '', 
  prefix = '', 
  isAnimating = false 
}) => {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (isAnimating) {
      const start = displayValue;
      const end = value;
      const duration = 2000; // 2 seconds
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
        const easedProgress = easeOutCubic(progress);
        
        const currentValue = Math.round(start + (end - start) * easedProgress);
        setDisplayValue(currentValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    } else {
      setDisplayValue(value);
    }
  }, [value, isAnimating, displayValue]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={`bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/30 hover:border-${color}-400/30 transition-all duration-300`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl bg-gradient-to-r from-${color}-500/20 to-${color}-600/20 text-${color}-400`}>
          {icon}
        </div>
        {isAnimating && (
          <div className="flex items-center gap-2">
            <RefreshCw className={`w-4 h-4 text-${color}-400 animate-spin`} />
            <span className={`text-xs text-${color}-400`}>Updating</span>
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <div className={`text-3xl font-bold text-${color}-400`}>
          {prefix}{displayValue.toLocaleString()}{suffix}
        </div>
        <div className="text-gray-300 text-sm font-medium">{label}</div>
      </div>
      
      {isAnimating && (
        <div className="mt-4">
          <div className={`w-full bg-gray-700 rounded-full h-1`}>
            <motion.div 
              className={`bg-gradient-to-r from-${color}-500 to-${color}-600 h-1 rounded-full`}
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, ease: 'easeOut' }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
};

const ClientCounterReset: React.FC = () => {
  const [stats, setStats] = useState<ClientStats>({
    totalClients: 0,
    successfulCases: 0,
    countriesServed: 0,
    satisfactionRate: 0,
    activeApplications: 0,
    completedApplications: 0,
    averageProcessingTime: 0,
    consultationsCompleted: 0,
    lastUpdated: new Date(),
    resetHistory: []
  });

  const [isResetting, setIsResetting] = useState(false);
  const [showResetConfirmation, setShowResetConfirmation] = useState(false);
  const [resetReason, setResetReason] = useState('');
  const [showTransparencyInfo, setShowTransparencyInfo] = useState(false);
  const [animatingCounters, setAnimatingCounters] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Initialize with reset values (all zeros for transparency)
    const initialStats: ClientStats = {
      totalClients: 0,
      successfulCases: 0,
      countriesServed: 0,
      satisfactionRate: 0,
      activeApplications: 0,
      completedApplications: 0,
      averageProcessingTime: 0,
      consultationsCompleted: 0,
      lastUpdated: new Date(),
      resetHistory: [
        {
          date: new Date(),
          reason: 'Transparency Initiative - Starting fresh with accurate reporting',
          previousStats: {}
        }
      ]
    };
    
    setStats(initialStats);
  }, []);

  const handleReset = async () => {
    if (!resetReason.trim()) {
      alert('Please provide a reason for the reset');
      return;
    }

    setIsResetting(true);
    setAnimatingCounters(new Set(['all']));

    // Store previous stats
    const previousStats = { ...stats };
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Reset all counters to 0
    const resetStats: ClientStats = {
      totalClients: 0,
      successfulCases: 0,
      countriesServed: 0,
      satisfactionRate: 0,
      activeApplications: 0,
      completedApplications: 0,
      averageProcessingTime: 0,
      consultationsCompleted: 0,
      lastUpdated: new Date(),
      resetHistory: [
        ...stats.resetHistory,
        {
          date: new Date(),
          reason: resetReason,
          previousStats: {
            totalClients: previousStats.totalClients,
            successfulCases: previousStats.successfulCases,
            countriesServed: previousStats.countriesServed,
            satisfactionRate: previousStats.satisfactionRate
          }
        }
      ]
    };

    setStats(resetStats);
    setIsResetting(false);
    setShowResetConfirmation(false);
    setResetReason('');
    
    // Stop animation after 3 seconds
    setTimeout(() => {
      setAnimatingCounters(new Set());
    }, 3000);
  };

  const counters: CounterItem[] = [
    {
      id: 'totalClients',
      label: 'Total Clients Served',
      value: stats.totalClients,
      icon: <Users className="w-6 h-6" />,
      color: 'blue'
    },
    {
      id: 'successfulCases',
      label: 'Successful Cases',
      value: stats.successfulCases,
      icon: <Trophy className="w-6 h-6" />,
      color: 'green'
    },
    {
      id: 'countriesServed',
      label: 'Countries Served',
      value: stats.countriesServed,
      icon: <Globe className="w-6 h-6" />,
      color: 'purple'
    },
    {
      id: 'satisfactionRate',
      label: 'Satisfaction Rate',
      value: stats.satisfactionRate,
      icon: <Star className="w-6 h-6" />,
      color: 'yellow',
      suffix: '%'
    },
    {
      id: 'activeApplications',
      label: 'Active Applications',
      value: stats.activeApplications,
      icon: <Activity className="w-6 h-6" />,
      color: 'orange'
    },
    {
      id: 'completedApplications',
      label: 'Completed Applications',
      value: stats.completedApplications,
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'emerald'
    },
    {
      id: 'averageProcessingTime',
      label: 'Avg Processing Time',
      value: stats.averageProcessingTime,
      icon: <Clock className="w-6 h-6" />,
      color: 'indigo',
      suffix: ' days'
    },
    {
      id: 'consultationsCompleted',
      label: 'Consultations Completed',
      value: stats.consultationsCompleted,
      icon: <MessageCircle className="w-6 h-6" />,
      color: 'pink'
    }
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 overflow-hidden">
      {/* Background Effects */}
      <aside className="absolute inset-0">
        <figure className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
        <figure className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </aside>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <nav className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 backdrop-blur-sm rounded-full px-6 py-3 border border-blue-400/30 mb-6">
            <Shield className="w-6 h-6 text-blue-400" />
            <span className="text-blue-400 font-semibold">Transparent Reporting</span>
            <Eye className="w-6 h-6 text-blue-400" />
          </nav>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Client Statistics
            </span>
            <br />
            <span className="text-white text-3xl md:text-4xl">Reset for Transparency</span>
          </h2>
          
          <p className="text-xl text-blue-200 max-w-4xl mx-auto mb-8">
            In our commitment to transparency and accurate reporting, we have reset all client counters to zero. 
            This ensures that all statistics reflect genuine, verifiable data moving forward.
          </p>

          {/* Transparency Info Button */}
          <button
            onClick={() => setShowTransparencyInfo(!showTransparencyInfo)}
            className="inline-flex items-center gap-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 px-6 py-3 rounded-xl border border-blue-400/30 transition-all duration-300"
          >
            <Info className="w-5 h-5" />
            Why We Reset Our Counters
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showTransparencyInfo ? 'rotate-180' : ''}`} />
          </button>

          {/* Transparency Information */}
          {showTransparencyInfo && (
            <motion.aside
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-8 bg-gradient-to-r from-blue-800/30 to-indigo-800/30 backdrop-blur-xl rounded-2xl p-8 border border-blue-400/20 text-left max-w-4xl mx-auto"
            >
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <Shield className="w-6 h-6 text-blue-400" />
                Our Commitment to Transparency
              </h3>
              <article className="space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">Honest Reporting:</strong> We believe in providing accurate, verifiable statistics 
                  rather than inflated numbers that don't reflect reality.
                </p>
                <p>
                  <strong className="text-white">Fresh Start:</strong> By resetting our counters, we ensure that every statistic 
                  you see represents real, current client interactions and successful outcomes.
                </p>
                <p>
                  <strong className="text-white">Verifiable Data:</strong> All future statistics will be backed by documented 
                  cases and can be verified through our transparent reporting system.
                </p>
                <p>
                  <strong className="text-white">Trust Building:</strong> This initiative demonstrates our commitment to 
                  building trust through honesty and transparency in all our communications.
                </p>
              </article>
              
              <aside className="mt-6 p-4 bg-green-500/10 rounded-xl border border-green-400/20">
                <header className="flex items-center gap-3 text-green-400 mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">What This Means for You</span>
                </header>
                <p className="text-green-200 text-sm">
                  Every statistic you see from now on represents genuine client success stories and real outcomes. 
                  You can trust that our numbers reflect actual performance, not marketing inflation.
                </p>
              </aside>
            </motion.aside>
          )}
        </motion.header>

        {/* Statistics Grid */}
        <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {counters.map((counter, index) => (
            <motion.article
              key={counter.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <CounterDisplay
                label={counter.label}
                value={counter.value}
                icon={counter.icon}
                color={counter.color}
                suffix={counter.suffix}
                prefix={counter.prefix}
                isAnimating={animatingCounters.has(counter.id)}
              />
            </motion.article>
          ))}
        </section>

        {/* Reset History */}
        {stats.resetHistory.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/30 mb-12"
          >
            <header className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <RotateCcw className="w-6 h-6 text-blue-400" />
              Reset History
            </header>
            <nav className="space-y-4">
              {stats.resetHistory.slice(-3).reverse().map((reset, index) => (
                <article
                  key={index}
                  className="bg-gradient-to-r from-blue-800/20 to-indigo-800/20 rounded-2xl p-6 border border-blue-400/20"
                >
                  <header className="flex items-start justify-between mb-3">
                    <figure className="flex items-center gap-3">
                      <aside className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                        <RotateCcw className="w-4 h-4" />
                      </aside>
                      <section>
                        <time className="text-white font-semibold">
                          {reset.date.toLocaleDateString()}
                        </time>
                        <time className="text-blue-200 text-sm block">
                          {reset.date.toLocaleTimeString()}
                        </time>
                      </section>
                    </figure>
                    <aside className="text-blue-400 text-sm">
                      Reset #{stats.resetHistory.length - index}
                    </aside>
                  </header>
                  <p className="text-gray-300 text-sm mb-3">{reset.reason}</p>
                  {Object.keys(reset.previousStats).length > 0 && (
                    <footer className="text-xs text-gray-400">
                      Previous stats archived for transparency
                    </footer>
                  )}
                </article>
              ))}
            </nav>
          </motion.section>
        )}

        {/* Admin Reset Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-red-800/20 to-orange-800/20 backdrop-blur-xl rounded-3xl p-8 border border-red-400/20"
        >
          <header className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <AlertTriangle className="w-8 h-8 text-red-400" />
              Admin Reset Controls
            </h3>
            <p className="text-red-200 max-w-2xl mx-auto">
              Use this section to reset all statistics. This action is irreversible and should only be used 
              when necessary for transparency or data accuracy purposes.
            </p>
          </header>

          <article className="max-w-md mx-auto">
            <button
              onClick={() => setShowResetConfirmation(!showResetConfirmation)}
              className="w-full bg-gradient-to-r from-red-500/20 to-orange-500/20 hover:from-red-500/30 hover:to-orange-500/30 text-red-400 font-bold py-4 px-6 rounded-xl border border-red-400/30 transition-all duration-300"
            >
              Reset All Statistics
            </button>

            {showResetConfirmation && (
              <aside className="mt-6 p-6 bg-red-900/20 rounded-2xl border border-red-400/30">
                <header className="text-red-400 font-bold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Confirm Reset Action
                </header>
                <section className="space-y-4">
                  <label className="block">
                    <span className="text-red-300 text-sm font-medium mb-2 block">
                      Reason for Reset (Required)
                    </span>
                    <textarea
                      value={resetReason}
                      onChange={(e) => setResetReason(e.target.value)}
                      placeholder="Enter the reason for resetting all statistics..."
                      className="w-full p-3 rounded-xl bg-gray-800/50 border border-gray-600/30 text-white placeholder-gray-400 focus:border-red-400/50 focus:outline-none"
                      rows={3}
                    />
                  </label>
                  <nav className="flex gap-3">
                    <button
                      onClick={handleReset}
                      disabled={isResetting || !resetReason.trim()}
                      className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 disabled:cursor-not-allowed"
                    >
                      {isResetting ? (
                        <span className="flex items-center justify-center gap-2">
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          Resetting...
                        </span>
                      ) : (
                        'Confirm Reset'
                      )}
                    </button>
                    <button
                      onClick={() => {
                        setShowResetConfirmation(false);
                        setResetReason('');
                      }}
                      className="bg-gray-500/20 hover:bg-gray-500/30 text-gray-400 font-bold py-3 px-6 rounded-xl transition-all duration-300"
                    >
                      Cancel
                    </button>
                  </nav>
                </section>
              </aside>
            )}
          </article>
        </motion.section>
      </main>
    </section>
  );
};

export default ClientCounterReset;