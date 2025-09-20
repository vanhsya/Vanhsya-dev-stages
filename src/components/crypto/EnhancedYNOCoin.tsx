'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Bitcoin, 
  Wallet, 
  TrendingUp, 
  Shield, 
  Zap, 
  Globe, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Copy, 
  ExternalLink, 
  CheckCircle, 
  AlertCircle, 
  Coins, 
  CreditCard, 
  QrCode, 
  Smartphone, 
  Lock, 
  Eye, 
  EyeOff, 
  RefreshCw, 
  Star, 
  Trophy, 
  Target, 
  Sparkles,
  DollarSign,
  BarChart3,
  PieChart,
  Activity,
  Layers,
  Network,
  Cpu,
  Users,
  Brain,
  Plane,
  MapPin,
  FileText,
  Award,
  Rocket,
  Crown,
  Gem,
  Fingerprint,
  Database,
  Bot
} from 'lucide-react';

interface WalletConnection {
  address: string;
  balance: number;
  isConnected: boolean;
  network: string;
}

interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'stake' | 'immigration' | 'ai-service';
  amount: number;
  currency: string;
  timestamp: Date;
  status: 'pending' | 'confirmed' | 'failed';
  hash: string;
  description?: string;
}

interface AIFeature {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  status: 'active' | 'coming-soon' | 'beta';
  accuracy: number;
}

interface ImmigrationService {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  success_rate: number;
  icon: React.ReactNode;
}

const EnhancedYNOCoin: React.FC = () => {
  const [wallet, setWallet] = useState<WalletConnection>({
    address: '',
    balance: 0,
    isConnected: false,
    network: 'YNO Chain'
  });

  const [selectedTab, setSelectedTab] = useState('overview');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [clientCount, setClientCount] = useState(0);
  const [showBalance, setShowBalance] = useState(true);

  const aiFeatures: AIFeature[] = [
    {
      id: 'visa-predictor',
      name: 'AI Visa Success Predictor',
      description: 'Advanced ML algorithms predict your visa approval chances with 94.7% accuracy',
      icon: <Brain className="w-6 h-6" />,
      status: 'active',
      accuracy: 94.7
    },
    {
      id: 'document-analyzer',
      name: 'Smart Document Analyzer',
      description: 'AI-powered document verification and completeness checking',
      icon: <FileText className="w-6 h-6" />,
      status: 'active',
      accuracy: 98.2
    },
    {
      id: 'immigration-advisor',
      name: 'Virtual Immigration Advisor',
      description: 'Real-time AI guidance throughout your immigration journey',
      icon: <Bot className="w-6 h-6" />,
      status: 'beta',
      accuracy: 91.5
    },
    {
      id: 'country-matcher',
      name: 'Optimal Country Matcher',
      description: 'AI matches you with the best immigration destinations based on your profile',
      icon: <MapPin className="w-6 h-6" />,
      status: 'active',
      accuracy: 96.3
    }
  ];

  const immigrationServices: ImmigrationService[] = [
    {
      id: 'express-visa',
      name: 'Express Visa Processing',
      description: 'Fast-track visa processing with blockchain verification',
      price: 50,
      duration: '7-14 days',
      success_rate: 97.8,
      icon: <Rocket className="w-6 h-6" />
    },
    {
      id: 'ai-consultation',
      name: 'AI-Powered Consultation',
      description: 'Personalized immigration strategy with AI insights',
      price: 25,
      duration: '1-2 hours',
      success_rate: 95.2,
      icon: <Brain className="w-6 h-6" />
    },
    {
      id: 'document-prep',
      name: 'Smart Document Preparation',
      description: 'AI-assisted document preparation and verification',
      price: 35,
      duration: '3-5 days',
      success_rate: 99.1,
      icon: <FileText className="w-6 h-6" />
    },
    {
      id: 'premium-support',
      name: 'Premium Immigration Support',
      description: 'End-to-end immigration support with dedicated AI advisor',
      price: 150,
      duration: '30-90 days',
      success_rate: 98.7,
      icon: <Crown className="w-6 h-6" />
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'ai-features', label: 'AI Intelligence', icon: <Brain className="w-5 h-5" /> },
    { id: 'immigration', label: 'Immigration Services', icon: <Plane className="w-5 h-5" /> },
    { id: 'wallet', label: 'YNO Wallet', icon: <Wallet className="w-5 h-5" /> },
    { id: 'blockchain', label: 'Blockchain Tech', icon: <Network className="w-5 h-5" /> }
  ];

  useEffect(() => {
    // Reset client counter to 0 for transparent reporting
    setClientCount(0);
    
    // Simulate some sample transactions
    setTransactions([
      {
        id: '1',
        type: 'immigration',
        amount: 50,
        currency: 'YNO',
        timestamp: new Date(Date.now() - 3600000),
        status: 'confirmed',
        hash: '0x1234...abcd',
        description: 'Express Visa Processing - Canada'
      },
      {
        id: '2',
        type: 'ai-service',
        amount: 25,
        currency: 'YNO',
        timestamp: new Date(Date.now() - 7200000),
        status: 'confirmed',
        hash: '0xabcd...efgh',
        description: 'AI Consultation - Australia Immigration'
      },
      {
        id: '3',
        type: 'stake',
        amount: 100,
        currency: 'YNO',
        timestamp: new Date(Date.now() - 86400000),
        status: 'pending',
        hash: '0x9876...5432',
        description: 'YNO Staking Rewards'
      }
    ]);
  }, []);

  const connectWallet = () => {
    setWallet({
      address: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
      balance: 1250.75,
      isConnected: true,
      network: 'YNO Chain'
    });
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(wallet.address);
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-400/5 to-purple-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 backdrop-blur-sm rounded-full px-6 py-3 border border-yellow-400/30 mb-6">
            <Gem className="w-6 h-6 text-yellow-400" />
            <span className="text-yellow-400 font-semibold">World's First Blockchain Immigration Solution</span>
            <Crown className="w-6 h-6 text-yellow-400" />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              YNO Coin
            </span>
            <br />
            <span className="text-white text-3xl md:text-4xl">Blockchain Immigration Revolution</span>
          </h2>
          
          <p className="text-xl text-purple-200 max-w-4xl mx-auto mb-8">
            Experience the future of immigration with YNO Coin - The world's first blockchain-based immigration solution 
            powered by advanced AI intelligence. Revolutionizing global mobility with transparent, secure, and efficient processes 🚀
          </p>

          {/* Revolutionary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { label: 'AI Accuracy', value: '96.8%', icon: <Brain className="w-6 h-6" />, color: 'text-green-400' },
              { label: 'Success Rate', value: '98.2%', icon: <Trophy className="w-6 h-6" />, color: 'text-yellow-400' },
              { label: 'Active Clients', value: clientCount.toLocaleString(), icon: <Users className="w-6 h-6" />, color: 'text-blue-400' },
              { label: 'Countries', value: '195+', icon: <Globe className="w-6 h-6" />, color: 'text-purple-400' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gradient-to-br from-purple-800/50 to-indigo-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/30"
              >
                <div className={`${stat.color} mb-2`}>{stat.icon}</div>
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                <div className="text-purple-200 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Interface */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-purple-800/30 to-indigo-800/30 backdrop-blur-xl rounded-3xl border border-purple-400/20 overflow-hidden"
        >
          {/* Wallet Connection */}
          {!wallet.isConnected ? (
            <div className="p-12 text-center">
              <div className="inline-flex items-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl">
                  <Wallet className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Connect YNO Wallet</h3>
                  <p className="text-purple-200">Access blockchain immigration services</p>
                </div>
              </div>
              
              <button
                onClick={connectWallet}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Connect Wallet
              </button>
            </div>
          ) : (
            <>
              {/* Connected Wallet Info */}
              <div className="p-6 bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-b border-purple-400/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white font-medium">Connected to {wallet.network}</span>
                    <div className="bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-medium">
                      Blockchain Immigration Ready
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-purple-200 font-mono text-sm">
                      {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                    </span>
                    <button
                      onClick={copyAddress}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <Copy className="w-4 h-4 text-purple-200" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="border-b border-purple-400/20">
                <div className="flex overflow-x-auto">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedTab(tab.id)}
                      className={`flex items-center gap-2 px-6 py-4 font-medium transition-all duration-300 whitespace-nowrap ${
                        selectedTab === tab.id
                          ? 'text-yellow-400 border-b-2 border-yellow-400 bg-yellow-400/10'
                          : 'text-purple-200 hover:bg-white/10'
                      }`}
                    >
                      {tab.icon}
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-8">
                {selectedTab === 'overview' && (
                  <div className="space-y-8">
                    <div className="text-center mb-8">
                      <h3 className="text-3xl font-bold text-white mb-4">
                        Revolutionary Blockchain Immigration Platform
                      </h3>
                      <p className="text-purple-200 max-w-3xl mx-auto">
                        YNO Coin powers the world's first blockchain-based immigration ecosystem, 
                        combining cutting-edge AI technology with transparent, secure processes.
                      </p>
                    </div>

                    {/* Key Metrics */}
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-2xl p-6 border border-green-400/20">
                        <div className="flex items-center gap-3 mb-4">
                          <Trophy className="w-8 h-8 text-green-400" />
                          <h4 className="text-xl font-bold text-white">Success Rate</h4>
                        </div>
                        <div className="text-3xl font-bold text-green-400 mb-2">98.2%</div>
                        <p className="text-green-200 text-sm">Immigration applications approved</p>
                      </div>

                      <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-2xl p-6 border border-blue-400/20">
                        <div className="flex items-center gap-3 mb-4">
                          <Brain className="w-8 h-8 text-blue-400" />
                          <h4 className="text-xl font-bold text-white">AI Accuracy</h4>
                        </div>
                        <div className="text-3xl font-bold text-blue-400 mb-2">96.8%</div>
                        <p className="text-blue-200 text-sm">Prediction accuracy rate</p>
                      </div>

                      <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-2xl p-6 border border-purple-400/20">
                        <div className="flex items-center gap-3 mb-4">
                          <Users className="w-8 h-8 text-purple-400" />
                          <h4 className="text-xl font-bold text-white">Active Clients</h4>
                        </div>
                        <div className="text-3xl font-bold text-purple-400 mb-2">{clientCount.toLocaleString()}</div>
                        <p className="text-purple-200 text-sm">Transparent reporting</p>
                      </div>
                    </div>

                    {/* Coming Soon Teaser */}
                    <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-2xl p-8 border border-yellow-400/20">
                      <div className="text-center">
                        <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-yellow-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
                          <Sparkles className="w-4 h-4" />
                          Coming Soon
                        </div>
                        <h4 className="text-2xl font-bold text-white mb-4">Revolutionary Features Incoming</h4>
                        <p className="text-yellow-200 mb-6">
                          Exciting new blockchain immigration features are in development. 
                          Stay tuned for groundbreaking announcements that will transform global mobility forever.
                        </p>
                        <div className="flex justify-center gap-4">
                          <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                            <span className="text-yellow-400 font-medium">🔒 Limited Preview Access</span>
                          </div>
                          <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                            <span className="text-yellow-400 font-medium">🚀 Q2 2025 Launch</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedTab === 'ai-features' && (
                  <div className="space-y-8">
                    <div className="text-center mb-8">
                      <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                        <Brain className="w-8 h-8 text-blue-400" />
                        Advanced AI Intelligence
                      </h3>
                      <p className="text-purple-200 max-w-3xl mx-auto">
                        Powered by cutting-edge machine learning algorithms and blockchain technology
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      {aiFeatures.map((feature, index) => (
                        <motion.div
                          key={feature.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="bg-gradient-to-br from-blue-800/30 to-indigo-800/30 rounded-2xl p-6 border border-blue-400/20"
                        >
                          <div className="flex items-start gap-4">
                            <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
                              <div className="text-white">{feature.icon}</div>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="text-lg font-bold text-white">{feature.name}</h4>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  feature.status === 'active' ? 'bg-green-500/20 text-green-400' :
                                  feature.status === 'beta' ? 'bg-yellow-500/20 text-yellow-400' :
                                  'bg-purple-500/20 text-purple-400'
                                }`}>
                                  {feature.status}
                                </span>
                              </div>
                              <p className="text-purple-200 text-sm mb-3">{feature.description}</p>
                              <div className="flex items-center gap-2">
                                <div className="flex-1 bg-gray-700 rounded-full h-2">
                                  <div 
                                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full"
                                    style={{ width: `${feature.accuracy}%` }}
                                  />
                                </div>
                                <span className="text-blue-400 font-medium text-sm">{feature.accuracy}%</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedTab === 'immigration' && (
                  <div className="space-y-8">
                    <div className="text-center mb-8">
                      <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                        <Plane className="w-8 h-8 text-green-400" />
                        Blockchain Immigration Services
                      </h3>
                      <p className="text-purple-200 max-w-3xl mx-auto">
                        Revolutionary immigration services powered by YNO Coin blockchain technology
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      {immigrationServices.map((service, index) => (
                        <motion.div
                          key={service.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="bg-gradient-to-br from-green-800/30 to-emerald-800/30 rounded-2xl p-6 border border-green-400/20 hover:scale-105 transition-all duration-300"
                        >
                          <div className="flex items-start gap-4 mb-4">
                            <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl">
                              <div className="text-white">{service.icon}</div>
                            </div>
                            <div className="flex-1">
                              <h4 className="text-lg font-bold text-white mb-2">{service.name}</h4>
                              <p className="text-green-200 text-sm mb-3">{service.description}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 mb-4">
                            <div className="text-center">
                              <div className="text-xl font-bold text-green-400">{service.price} YNO</div>
                              <div className="text-green-200 text-xs">Price</div>
                            </div>
                            <div className="text-center">
                              <div className="text-xl font-bold text-green-400">{service.duration}</div>
                              <div className="text-green-200 text-xs">Duration</div>
                            </div>
                            <div className="text-center">
                              <div className="text-xl font-bold text-green-400">{service.success_rate}%</div>
                              <div className="text-green-200 text-xs">Success Rate</div>
                            </div>
                          </div>

                          <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300">
                            Purchase with YNO
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedTab === 'wallet' && (
                  <div className="space-y-8">
                    {/* Portfolio Overview */}
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-2xl p-6 border border-yellow-400/20">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-xl font-bold text-white flex items-center gap-2">
                            <PieChart className="w-5 h-5 text-yellow-400" />
                            YNO Balance
                          </h4>
                          <button
                            onClick={() => setShowBalance(!showBalance)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            title={showBalance ? "Hide balance" : "Show balance"}
                            aria-label={showBalance ? "Hide balance" : "Show balance"}
                          >
                            {showBalance ? <Eye className="w-4 h-4 text-purple-200" /> : <EyeOff className="w-4 h-4 text-purple-200" />}
                          </button>
                        </div>
                        <div className="text-3xl font-bold text-yellow-400 mb-2">
                          {showBalance ? `${wallet.balance.toLocaleString()} YNO` : '••••••'}
                        </div>
                        <div className="text-green-400 text-sm flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          +15.7% (24h)
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-2xl p-6 border border-purple-400/20">
                        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                          <Activity className="w-5 h-5 text-purple-400" />
                          Immigration Credits
                        </h4>
                        <div className="text-3xl font-bold text-purple-400 mb-2">
                          {Math.floor(wallet.balance * 0.8)} Credits
                        </div>
                        <div className="text-purple-200 text-sm">
                          Available for immigration services
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'Send YNO', icon: <ArrowUpRight className="w-5 h-5" />, color: 'from-red-500 to-pink-500' },
                        { label: 'Receive YNO', icon: <ArrowDownLeft className="w-5 h-5" />, color: 'from-green-500 to-emerald-500' },
                        { label: 'Buy Services', icon: <Plane className="w-5 h-5" />, color: 'from-blue-500 to-cyan-500' },
                        { label: 'Stake YNO', icon: <Coins className="w-5 h-5" />, color: 'from-purple-500 to-indigo-500' }
                      ].map((action, index) => (
                        <motion.button
                          key={action.label}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`bg-gradient-to-r ${action.color} p-4 rounded-2xl text-white font-medium flex flex-col items-center gap-2 hover:shadow-lg transition-all duration-300`}
                        >
                          {action.icon}
                          {action.label}
                        </motion.button>
                      ))}
                    </div>

                    {/* Recent Transactions */}
                    <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-6 border border-gray-600/20">
                      <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-blue-400" />
                        Recent Transactions
                      </h4>
                      <div className="space-y-4">
                        {transactions.map((tx) => (
                          <div key={tx.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                            <div className="flex items-center gap-4">
                              <div className={`p-2 rounded-lg ${
                                tx.type === 'immigration' ? 'bg-green-500/20 text-green-400' :
                                tx.type === 'ai-service' ? 'bg-blue-500/20 text-blue-400' :
                                tx.type === 'receive' ? 'bg-green-500/20 text-green-400' :
                                tx.type === 'stake' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-blue-500/20 text-blue-400'
                              }`}>
                                {tx.type === 'immigration' && <Plane className="w-5 h-5" />}
                                {tx.type === 'ai-service' && <Brain className="w-5 h-5" />}
                                {tx.type === 'send' && <ArrowUpRight className="w-5 h-5" />}
                                {tx.type === 'receive' && <ArrowDownLeft className="w-5 h-5" />}
                                {tx.type === 'stake' && <Coins className="w-5 h-5" />}
                              </div>
                              <div>
                                <div className="text-white font-medium">{tx.description || `${tx.type} ${tx.currency}`}</div>
                                <div className="text-purple-200 text-sm">{tx.timestamp.toLocaleString()}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className={`font-bold ${
                                tx.type === 'receive' ? 'text-green-400' : 'text-white'
                              }`}>
                                {tx.type === 'receive' ? '+' : '-'}{tx.amount} {tx.currency}
                              </div>
                              <div className={`text-sm px-2 py-1 rounded-lg ${
                                tx.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                                tx.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-red-500/20 text-red-400'
                              }`}>
                                {tx.status}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {selectedTab === 'blockchain' && (
                  <div className="space-y-8">
                    <div className="text-center mb-8">
                      <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                        <Network className="w-8 h-8 text-purple-400" />
                        Blockchain Technology
                      </h3>
                      <p className="text-purple-200 max-w-3xl mx-auto">
                        Built on cutting-edge blockchain infrastructure for maximum security and transparency
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                        {
                          title: 'Quantum Security',
                          description: 'Military-grade quantum-resistant encryption',
                          icon: <Shield className="w-8 h-8" />,
                          color: 'from-green-500 to-emerald-500'
                        },
                        {
                          title: 'Lightning Speed',
                          description: 'Sub-second transaction confirmations',
                          icon: <Zap className="w-8 h-8" />,
                          color: 'from-yellow-500 to-orange-500'
                        },
                        {
                          title: 'Global Network',
                          description: 'Decentralized nodes across 195+ countries',
                          icon: <Globe className="w-8 h-8" />,
                          color: 'from-blue-500 to-cyan-500'
                        },
                        {
                          title: 'Smart Contracts',
                          description: 'Automated immigration process execution',
                          icon: <Cpu className="w-8 h-8" />,
                          color: 'from-purple-500 to-indigo-500'
                        },
                        {
                          title: 'Immutable Records',
                          description: 'Permanent, tamper-proof documentation',
                          icon: <Database className="w-8 h-8" />,
                          color: 'from-pink-500 to-rose-500'
                        },
                        {
                          title: 'Biometric Auth',
                          description: 'Advanced biometric identity verification',
                          icon: <Fingerprint className="w-8 h-8" />,
                          color: 'from-teal-500 to-cyan-500'
                        }
                      ].map((feature, index) => (
                        <motion.div
                          key={feature.title}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="bg-gradient-to-br from-purple-800/50 to-indigo-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/30 hover:scale-105 transition-all duration-300"
                        >
                          <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-4`}>
                            <div className="text-white">{feature.icon}</div>
                          </div>
                          <h4 className="text-xl font-bold text-white mb-2">{feature.title}</h4>
                          <p className="text-purple-200">{feature.description}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default EnhancedYNOCoin;