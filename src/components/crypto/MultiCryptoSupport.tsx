'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { 
  Bitcoin, 
  Coins, 
  CreditCard, 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpDown, 
  Shield, 
  Zap, 
  Globe, 
  Star, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  DollarSign, 
  Percent, 
  BarChart3, 
  PieChart, 
  Activity, 
  Smartphone, 
  Laptop, 
  Eye, 
  EyeOff, 
  Copy, 
  QrCode, 
  Send, 
  Download, 
  Upload, 
  RefreshCw, 
  Settings, 
  Bell, 
  Lock, 
  Unlock, 
  Key, 
  Fingerprint, 
  Users, 
  Award, 
  Gift, 
  Sparkles, 
  Flame, 
  Rocket, 
  Target, 
  Compass, 
  Map, 
  Navigation, 
  Search, 
  Filter, 
  SortAsc, 
  Calendar, 
  History, 
  Bookmark, 
  Heart, 
  Share2, 
  ExternalLink, 
  Info, 
  HelpCircle, 
  MessageCircle, 
  Phone, 
  Mail, 
  ChevronRight, 
  ChevronDown, 
  Plus, 
  Minus, 
  X, 
  Check
} from 'lucide-react';

interface Cryptocurrency {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  icon: string;
  color: string;
  supported: boolean;
  network: string;
  fees: {
    deposit: number;
    withdrawal: number;
    trading: number;
  };
}

interface Transaction {
  id: string;
  type: 'buy' | 'sell' | 'send' | 'receive' | 'swap';
  cryptocurrency: string;
  amount: number;
  value: number;
  status: 'pending' | 'completed' | 'failed';
  timestamp: Date;
  fee: number;
  hash?: string;
}

interface Portfolio {
  cryptocurrency: string;
  balance: number;
  value: number;
  allocation: number;
}

const MultiCryptoSupport: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'trade' | 'portfolio' | 'transactions' | 'settings'>('overview');
  const [selectedCrypto, setSelectedCrypto] = useState<Cryptocurrency | null>(null);
  const [cryptocurrencies, setCryptocurrencies] = useState<Cryptocurrency[]>([]);
  const [portfolio, setPortfolio] = useState<Portfolio[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [tradeAmount, setTradeAmount] = useState('');
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');

  // Mock cryptocurrency data
  useEffect(() => {
    setCryptocurrencies([
      {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'BTC',
        price: 43250.00,
        change24h: 2.45,
        marketCap: 847000000000,
        volume24h: 28500000000,
        icon: '₿',
        color: '#F7931A',
        supported: true,
        network: 'Bitcoin',
        fees: { deposit: 0, withdrawal: 0.0005, trading: 0.1 }
      },
      {
        id: 'ethereum',
        name: 'Ethereum',
        symbol: 'ETH',
        price: 2650.00,
        change24h: 1.85,
        marketCap: 318000000000,
        volume24h: 15200000000,
        icon: 'Ξ',
        color: '#627EEA',
        supported: true,
        network: 'Ethereum',
        fees: { deposit: 0, withdrawal: 0.005, trading: 0.1 }
      },
      {
        id: 'yno-coin',
        name: 'YNO Coin',
        symbol: 'YNO',
        price: 125.50,
        change24h: 8.75,
        marketCap: 2500000000,
        volume24h: 450000000,
        icon: '¥',
        color: '#6366F1',
        supported: true,
        network: 'Vanhsya Chain',
        fees: { deposit: 0, withdrawal: 0.001, trading: 0.05 }
      },
      {
        id: 'binance-coin',
        name: 'BNB',
        symbol: 'BNB',
        price: 315.75,
        change24h: -1.25,
        marketCap: 48500000000,
        volume24h: 1800000000,
        icon: 'B',
        color: '#F3BA2F',
        supported: true,
        network: 'BSC',
        fees: { deposit: 0, withdrawal: 0.002, trading: 0.1 }
      },
      {
        id: 'cardano',
        name: 'Cardano',
        symbol: 'ADA',
        price: 0.485,
        change24h: 3.15,
        marketCap: 17200000000,
        volume24h: 890000000,
        icon: '₳',
        color: '#0033AD',
        supported: true,
        network: 'Cardano',
        fees: { deposit: 0, withdrawal: 1, trading: 0.1 }
      },
      {
        id: 'solana',
        name: 'Solana',
        symbol: 'SOL',
        price: 98.25,
        change24h: 5.45,
        marketCap: 42800000000,
        volume24h: 2100000000,
        icon: '◎',
        color: '#9945FF',
        supported: true,
        network: 'Solana',
        fees: { deposit: 0, withdrawal: 0.01, trading: 0.1 }
      },
      {
        id: 'polygon',
        name: 'Polygon',
        symbol: 'MATIC',
        price: 0.825,
        change24h: -2.15,
        marketCap: 7650000000,
        volume24h: 420000000,
        icon: '⬟',
        color: '#8247E5',
        supported: true,
        network: 'Polygon',
        fees: { deposit: 0, withdrawal: 0.1, trading: 0.1 }
      },
      {
        id: 'chainlink',
        name: 'Chainlink',
        symbol: 'LINK',
        price: 14.85,
        change24h: 1.95,
        marketCap: 8250000000,
        volume24h: 650000000,
        icon: '⬢',
        color: '#375BD2',
        supported: true,
        network: 'Ethereum',
        fees: { deposit: 0, withdrawal: 0.1, trading: 0.1 }
      }
    ]);

    // Mock portfolio data
    setPortfolio([
      { cryptocurrency: 'BTC', balance: 0.5, value: 21625.00, allocation: 45.2 },
      { cryptocurrency: 'ETH', balance: 8.2, value: 21730.00, allocation: 45.4 },
      { cryptocurrency: 'YNO', balance: 25.0, value: 3137.50, allocation: 6.6 },
      { cryptocurrency: 'BNB', balance: 4.5, value: 1420.88, allocation: 2.8 }
    ]);

    // Mock transaction data
    setTransactions([
      {
        id: '1',
        type: 'buy',
        cryptocurrency: 'BTC',
        amount: 0.1,
        value: 4325.00,
        status: 'completed',
        timestamp: new Date(Date.now() - 3600000),
        fee: 4.33,
        hash: '0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890'
      },
      {
        id: '2',
        type: 'sell',
        cryptocurrency: 'ETH',
        amount: 2.0,
        value: 5300.00,
        status: 'completed',
        timestamp: new Date(Date.now() - 7200000),
        fee: 5.30
      },
      {
        id: '3',
        type: 'swap',
        cryptocurrency: 'YNO',
        amount: 10.0,
        value: 1255.00,
        status: 'pending',
        timestamp: new Date(Date.now() - 1800000),
        fee: 0.63
      }
    ]);
  }, []);

  const totalPortfolioValue = portfolio.reduce((sum, item) => sum + item.value, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
    return num.toFixed(2);
  };

  const handleTrade = () => {
    if (!selectedCrypto || !tradeAmount) return;
    
    setIsLoading(true);
    setTimeout(() => {
      const newTransaction: Transaction = {
        id: Date.now().toString(),
        type: tradeType,
        cryptocurrency: selectedCrypto.symbol,
        amount: parseFloat(tradeAmount),
        value: parseFloat(tradeAmount) * selectedCrypto.price,
        status: 'pending',
        timestamp: new Date(),
        fee: (parseFloat(tradeAmount) * selectedCrypto.price * selectedCrypto.fees.trading) / 100
      };
      
      setTransactions(prev => [newTransaction, ...prev]);
      setTradeAmount('');
      setIsLoading(false);
    }, 2000);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-pink-400 to-indigo-500 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-indigo-400/30">
            <Coins className="w-5 h-5 text-indigo-400" />
            <span className="text-indigo-200 font-semibold">💎 Multi-Crypto Platform</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Multi-Cryptocurrency Support
            </span>
          </h2>
          
          <p className="text-xl text-indigo-200 max-w-4xl mx-auto mb-8">
            Trade, manage, and transact with multiple cryptocurrencies on our advanced platform. 
            Experience seamless multi-chain support with institutional-grade security 🚀
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { label: 'Supported Coins', value: '50+', icon: <Coins className="w-6 h-6" /> },
              { label: 'Trading Pairs', value: '200+', icon: <ArrowUpDown className="w-6 h-6" /> },
              { label: 'Daily Volume', value: '$2.5B', icon: <BarChart3 className="w-6 h-6" /> },
              { label: 'Security Score', value: '99.9%', icon: <Shield className="w-6 h-6" /> }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20"
              >
                <div className="text-indigo-400 mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-indigo-200 text-sm">{stat.label}</div>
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
          className="bg-gradient-to-br from-indigo-800/50 to-purple-800/50 backdrop-blur-sm rounded-3xl border border-indigo-400/30 overflow-hidden"
        >
          {/* Tab Navigation */}
          <div className="p-8 border-b border-indigo-400/20">
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { id: 'overview', label: 'Overview', icon: <PieChart className="w-4 h-4" /> },
                { id: 'trade', label: 'Trade', icon: <ArrowUpDown className="w-4 h-4" /> },
                { id: 'portfolio', label: 'Portfolio', icon: <Wallet className="w-4 h-4" /> },
                { id: 'transactions', label: 'Transactions', icon: <History className="w-4 h-4" /> },
                { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id as any)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    selectedTab === tab.id
                      ? 'bg-gradient-to-r from-indigo-600/30 to-purple-600/30 text-indigo-400 border border-indigo-400/30'
                      : 'text-indigo-200 hover:bg-white/10'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Portfolio Summary */}
            <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Total Portfolio Value</h3>
                <button
                  onClick={() => setShowBalance(!showBalance)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  title="Toggle balance visibility"
                >
                  {showBalance ? <Eye className="w-5 h-5 text-indigo-400" /> : <EyeOff className="w-5 h-5 text-indigo-400" />}
                </button>
              </div>
              
              <div className="text-4xl font-bold text-white mb-2">
                {showBalance ? formatCurrency(totalPortfolioValue) : '••••••'}
              </div>
              
              <div className="flex items-center gap-2 text-green-400">
                <TrendingUp className="w-4 h-4" />
                <span className="font-medium">+12.5% (24h)</span>
                <span className="text-indigo-200">• +$5,847.32</span>
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {selectedTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <PieChart className="w-6 h-6 text-indigo-400" />
                    Market Overview
                  </h3>

                  {/* Cryptocurrency Grid */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {cryptocurrencies.map((crypto, index) => (
                      <motion.div
                        key={crypto.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20 hover:scale-105 transition-all duration-300 cursor-pointer"
                        onClick={() => setSelectedCrypto(crypto)}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div 
                              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
                              style={{ backgroundColor: crypto.color }}
                            >
                              {crypto.icon}
                            </div>
                            <div>
                              <div className="text-white font-bold">{crypto.symbol}</div>
                              <div className="text-indigo-200 text-sm">{crypto.name}</div>
                            </div>
                          </div>
                          {crypto.supported && (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          )}
                        </div>

                        <div className="space-y-2">
                          <div className="text-2xl font-bold text-white">
                            {formatCurrency(crypto.price)}
                          </div>
                          
                          <div className={`flex items-center gap-1 text-sm font-medium ${
                            crypto.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {crypto.change24h >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                            {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h.toFixed(2)}%
                          </div>

                          <div className="text-indigo-200 text-sm">
                            Vol: ${formatNumber(crypto.volume24h)}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {selectedTab === 'trade' && (
                <motion.div
                  key="trade"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <ArrowUpDown className="w-6 h-6 text-indigo-400" />
                    Trade Cryptocurrencies
                  </h3>

                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Trading Interface */}
                    <div className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20">
                      <h4 className="text-xl font-bold text-white mb-6">Quick Trade</h4>
                      
                      <div className="space-y-6">
                        {/* Trade Type Toggle */}
                        <div className="flex bg-indigo-900/50 rounded-xl p-1">
                          <button
                            onClick={() => setTradeType('buy')}
                            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                              tradeType === 'buy'
                                ? 'bg-green-600 text-white'
                                : 'text-indigo-200 hover:bg-white/10'
                            }`}
                          >
                            Buy
                          </button>
                          <button
                            onClick={() => setTradeType('sell')}
                            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                              tradeType === 'sell'
                                ? 'bg-red-600 text-white'
                                : 'text-indigo-200 hover:bg-white/10'
                            }`}
                          >
                            Sell
                          </button>
                        </div>

                        {/* Cryptocurrency Selection */}
                        <div className="space-y-2">
                          <label className="text-indigo-200 font-medium">Select Cryptocurrency</label>
                          <select
                            value={selectedCrypto?.id || ''}
                            onChange={(e) => {
                              const crypto = cryptocurrencies.find(c => c.id === e.target.value);
                              setSelectedCrypto(crypto || null);
                            }}
                            className="w-full bg-indigo-900/50 border border-indigo-400/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-400"
                            title="Select cryptocurrency to trade"
                          >
                            <option value="">Choose a cryptocurrency</option>
                            {cryptocurrencies.filter(c => c.supported).map(crypto => (
                              <option key={crypto.id} value={crypto.id}>
                                {crypto.name} ({crypto.symbol}) - {formatCurrency(crypto.price)}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Amount Input */}
                        <div className="space-y-2">
                          <label className="text-indigo-200 font-medium">Amount</label>
                          <div className="relative">
                            <input
                              type="number"
                              placeholder="0.00"
                              value={tradeAmount}
                              onChange={(e) => setTradeAmount(e.target.value)}
                              className="w-full bg-indigo-900/50 border border-indigo-400/30 rounded-xl px-4 py-3 text-white placeholder-indigo-300 focus:outline-none focus:border-indigo-400"
                            />
                            {selectedCrypto && (
                              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-indigo-200">
                                {selectedCrypto.symbol}
                              </div>
                            )}
                          </div>
                          {selectedCrypto && tradeAmount && (
                            <div className="text-indigo-200 text-sm">
                              ≈ {formatCurrency(parseFloat(tradeAmount) * selectedCrypto.price)}
                            </div>
                          )}
                        </div>

                        {/* Trade Button */}
                        <button
                          onClick={handleTrade}
                          disabled={!selectedCrypto || !tradeAmount || isLoading}
                          className={`w-full font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 ${
                            tradeType === 'buy'
                              ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700'
                              : 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700'
                          } disabled:opacity-50 disabled:cursor-not-allowed text-white`}
                        >
                          {isLoading ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              Processing...
                            </>
                          ) : (
                            <>
                              <ArrowUpDown className="w-5 h-5" />
                              {tradeType === 'buy' ? 'Buy' : 'Sell'} {selectedCrypto?.symbol || 'Crypto'}
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Market Data */}
                    <div className="space-y-6">
                      {selectedCrypto && (
                        <div className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20">
                          <h4 className="text-xl font-bold text-white mb-4">Market Data</h4>
                          
                          <div className="space-y-4">
                            <div className="flex items-center gap-3 mb-4">
                              <div 
                                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                                style={{ backgroundColor: selectedCrypto.color }}
                              >
                                {selectedCrypto.icon}
                              </div>
                              <div>
                                <div className="text-xl font-bold text-white">{selectedCrypto.name}</div>
                                <div className="text-indigo-200">{selectedCrypto.symbol}</div>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <div className="text-indigo-200 text-sm">Current Price</div>
                                <div className="text-2xl font-bold text-white">
                                  {formatCurrency(selectedCrypto.price)}
                                </div>
                              </div>
                              <div>
                                <div className="text-indigo-200 text-sm">24h Change</div>
                                <div className={`text-xl font-bold ${
                                  selectedCrypto.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                                }`}>
                                  {selectedCrypto.change24h >= 0 ? '+' : ''}{selectedCrypto.change24h.toFixed(2)}%
                                </div>
                              </div>
                              <div>
                                <div className="text-indigo-200 text-sm">Market Cap</div>
                                <div className="text-lg font-bold text-white">
                                  ${formatNumber(selectedCrypto.marketCap)}
                                </div>
                              </div>
                              <div>
                                <div className="text-indigo-200 text-sm">24h Volume</div>
                                <div className="text-lg font-bold text-white">
                                  ${formatNumber(selectedCrypto.volume24h)}
                                </div>
                              </div>
                            </div>

                            <div className="border-t border-indigo-400/20 pt-4">
                              <div className="text-indigo-200 text-sm mb-2">Trading Fees</div>
                              <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-indigo-200">Trading:</span>
                                  <span className="text-white">{selectedCrypto.fees.trading}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-indigo-200">Withdrawal:</span>
                                  <span className="text-white">{selectedCrypto.fees.withdrawal} {selectedCrypto.symbol}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Security Features */}
                      <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/20">
                        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                          <Shield className="w-5 h-5 text-green-400" />
                          Security Features
                        </h4>
                        
                        <div className="space-y-3">
                          {[
                            { icon: <Lock className="w-4 h-4" />, label: 'Cold Storage', desc: '95% of funds secured offline' },
                            { icon: <Fingerprint className="w-4 h-4" />, label: '2FA Authentication', desc: 'Multi-factor security' },
                            { icon: <Key className="w-4 h-4" />, label: 'Hardware Security', desc: 'HSM-protected keys' }
                          ].map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <div className="text-green-400">{feature.icon}</div>
                              <div>
                                <div className="text-white font-medium">{feature.label}</div>
                                <div className="text-green-200 text-sm">{feature.desc}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {selectedTab === 'portfolio' && (
                <motion.div
                  key="portfolio"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <Wallet className="w-6 h-6 text-indigo-400" />
                    Portfolio Management
                  </h3>

                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Portfolio Breakdown */}
                    <div className="lg:col-span-2 space-y-6">
                      {portfolio.map((item, index) => {
                        const crypto = cryptocurrencies.find(c => c.symbol === item.cryptocurrency);
                        if (!crypto) return null;

                        return (
                          <motion.div
                            key={item.cryptocurrency}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20"
                          >
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div 
                                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                                  style={{ backgroundColor: crypto.color }}
                                >
                                  {crypto.icon}
                                </div>
                                <div>
                                  <div className="text-xl font-bold text-white">{crypto.name}</div>
                                  <div className="text-indigo-200">{crypto.symbol}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-white">
                                  {showBalance ? formatCurrency(item.value) : '••••••'}
                                </div>
                                <div className="text-indigo-200">
                                  {showBalance ? `${item.balance} ${crypto.symbol}` : '••••••'}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="text-indigo-200">
                                Portfolio Allocation: {item.allocation.toFixed(1)}%
                              </div>
                              <div className="flex gap-2">
                                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                  Buy
                                </button>
                                <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                  Sell
                                </button>
                              </div>
                            </div>

                            {/* Allocation Bar */}
                            <div className="mt-4">
                              <div className="w-full bg-indigo-900/50 rounded-full h-2">
                                <div 
                                  className="h-2 rounded-full transition-all duration-500"
                                  style={{ 
                                    width: `${item.allocation}%`,
                                    backgroundColor: crypto.color 
                                  }}
                                />
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Portfolio Stats */}
                    <div className="space-y-6">
                      <div className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20">
                        <h4 className="text-lg font-bold text-white mb-4">Portfolio Stats</h4>
                        
                        <div className="space-y-4">
                          <div>
                            <div className="text-indigo-200 text-sm">Total Value</div>
                            <div className="text-2xl font-bold text-white">
                              {showBalance ? formatCurrency(totalPortfolioValue) : '••••••'}
                            </div>
                          </div>
                          
                          <div>
                            <div className="text-indigo-200 text-sm">24h P&L</div>
                            <div className="text-xl font-bold text-green-400">
                              +{showBalance ? '$5,847.32' : '••••••'} (+12.5%)
                            </div>
                          </div>
                          
                          <div>
                            <div className="text-indigo-200 text-sm">Best Performer</div>
                            <div className="text-lg font-bold text-white">YNO (+8.75%)</div>
                          </div>
                          
                          <div>
                            <div className="text-indigo-200 text-sm">Diversification</div>
                            <div className="text-lg font-bold text-white">4 Assets</div>
                          </div>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20">
                        <h4 className="text-lg font-bold text-white mb-4">Quick Actions</h4>
                        
                        <div className="space-y-3">
                          <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
                            <Plus className="w-4 h-4" />
                            Add Funds
                          </button>
                          <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
                            <ArrowUpDown className="w-4 h-4" />
                            Rebalance
                          </button>
                          <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
                            <Download className="w-4 h-4" />
                            Export Data
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {selectedTab === 'transactions' && (
                <motion.div
                  key="transactions"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <History className="w-6 h-6 text-indigo-400" />
                    Transaction History
                  </h3>

                  <div className="space-y-4">
                    {transactions.map((transaction, index) => {
                      const crypto = cryptocurrencies.find(c => c.symbol === transaction.cryptocurrency);
                      if (!crypto) return null;

                      return (
                        <motion.div
                          key={transaction.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div 
                                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
                                style={{ backgroundColor: crypto.color }}
                              >
                                {crypto.icon}
                              </div>
                              
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-lg font-bold text-white capitalize">
                                    {transaction.type}
                                  </span>
                                  <span className="text-indigo-200">{crypto.symbol}</span>
                                  <div className={`px-2 py-1 rounded-lg text-xs font-medium ${
                                    transaction.status === 'completed' ? 'bg-green-600/20 text-green-400' :
                                    transaction.status === 'pending' ? 'bg-yellow-600/20 text-yellow-400' :
                                    'bg-red-600/20 text-red-400'
                                  }`}>
                                    {transaction.status}
                                  </div>
                                </div>
                                
                                <div className="text-indigo-200 text-sm">
                                  {transaction.timestamp.toLocaleString()}
                                </div>
                                
                                {transaction.hash && (
                                  <div className="text-indigo-300 text-xs font-mono">
                                    {transaction.hash.substring(0, 20)}...
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <div className={`text-xl font-bold ${
                                transaction.type === 'buy' || transaction.type === 'receive' ? 'text-green-400' : 'text-red-400'
                              }`}>
                                {transaction.type === 'buy' || transaction.type === 'receive' ? '+' : '-'}
                                {transaction.amount} {crypto.symbol}
                              </div>
                              
                              <div className="text-indigo-200">
                                {formatCurrency(transaction.value)}
                              </div>
                              
                              <div className="text-indigo-300 text-sm">
                                Fee: {formatCurrency(transaction.fee)}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {selectedTab === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <Settings className="w-6 h-6 text-indigo-400" />
                    Platform Settings
                  </h3>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Security Settings */}
                    <div className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20">
                      <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-indigo-400" />
                        Security
                      </h4>
                      
                      <div className="space-y-4">
                        {[
                          { label: '2FA Authentication', enabled: true, icon: <Fingerprint className="w-4 h-4" /> },
                          { label: 'Email Notifications', enabled: true, icon: <Mail className="w-4 h-4" /> },
                          { label: 'SMS Alerts', enabled: false, icon: <Phone className="w-4 h-4" /> },
                          { label: 'Withdrawal Whitelist', enabled: true, icon: <Lock className="w-4 h-4" /> }
                        ].map((setting, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-indigo-900/30 rounded-xl">
                            <div className="flex items-center gap-3">
                              <div className="text-indigo-400">{setting.icon}</div>
                              <span className="text-white font-medium">{setting.label}</span>
                            </div>
                            <button
                              className={`w-12 h-6 rounded-full transition-colors ${
                                setting.enabled ? 'bg-green-600' : 'bg-gray-600'
                              }`}
                              title={`Toggle ${setting.label}`}
                            >
                              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                                setting.enabled ? 'translate-x-6' : 'translate-x-1'
                              }`} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Trading Preferences */}
                    <div className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-indigo-400/20">
                      <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <ArrowUpDown className="w-5 h-5 text-indigo-400" />
                        Trading
                      </h4>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="text-indigo-200 font-medium mb-2 block">Default Trading Pair</label>
                          <select
                            className="w-full bg-indigo-900/50 border border-indigo-400/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-400"
                            title="Select default trading pair"
                          >
                            <option>BTC/USD</option>
                            <option>ETH/USD</option>
                            <option>YNO/USD</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="text-indigo-200 font-medium mb-2 block">Order Type</label>
                          <select
                            className="w-full bg-indigo-900/50 border border-indigo-400/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-400"
                            title="Select default order type"
                          >
                            <option>Market Order</option>
                            <option>Limit Order</option>
                            <option>Stop Loss</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="text-indigo-200 font-medium mb-2 block">Auto-Rebalance</label>
                          <div className="flex items-center justify-between p-3 bg-indigo-900/30 rounded-xl">
                            <span className="text-white">Enable Portfolio Rebalancing</span>
                            <button
                              className="w-12 h-6 bg-green-600 rounded-full"
                              title="Toggle auto-rebalance"
                            >
                              <div className="w-5 h-5 bg-white rounded-full translate-x-6 transition-transform" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Support Section */}
                  <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/20">
                    <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-blue-400" />
                      Support & Help
                    </h4>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <button className="bg-blue-600/30 hover:bg-blue-600/50 text-white p-4 rounded-xl transition-colors flex items-center gap-3">
                        <MessageCircle className="w-5 h-5" />
                        <div className="text-left">
                          <div className="font-medium">Live Chat</div>
                          <div className="text-sm text-blue-200">24/7 Support</div>
                        </div>
                      </button>
                      
                      <button className="bg-blue-600/30 hover:bg-blue-600/50 text-white p-4 rounded-xl transition-colors flex items-center gap-3">
                        <Mail className="w-5 h-5" />
                        <div className="text-left">
                          <div className="font-medium">Email Support</div>
                          <div className="text-sm text-blue-200">Response in 2h</div>
                        </div>
                      </button>
                      
                      <button className="bg-blue-600/30 hover:bg-blue-600/50 text-white p-4 rounded-xl transition-colors flex items-center gap-3">
                        <HelpCircle className="w-5 h-5" />
                        <div className="text-left">
                          <div className="font-medium">Help Center</div>
                          <div className="text-sm text-blue-200">FAQs & Guides</div>
                        </div>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MultiCryptoSupport;