'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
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
  Users
} from 'lucide-react';

interface WalletConnection {
  address: string;
  balance: number;
  isConnected: boolean;
  network: string;
}

interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'stake' | 'swap';
  amount: number;
  currency: string;
  timestamp: Date;
  status: 'pending' | 'confirmed' | 'failed';
  hash: string;
}

interface CryptoPrice {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  icon: string;
}

const YNOCoinIntegration: React.FC = () => {
  const [wallet, setWallet] = useState<WalletConnection>({
    address: '',
    balance: 0,
    isConnected: false,
    network: 'mainnet'
  });
  
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'wallet' | 'trade' | 'stake' | 'nft'>('wallet');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [cryptoPrices, setCryptoPrices] = useState<CryptoPrice[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for demonstration
  useEffect(() => {
    setCryptoPrices([
      { symbol: 'YNO', name: 'YNO Coin', price: 45.67, change24h: 12.5, icon: '🪙' },
      { symbol: 'BTC', name: 'Bitcoin', price: 43250.00, change24h: -2.3, icon: '₿' },
      { symbol: 'ETH', name: 'Ethereum', price: 2650.00, change24h: 5.8, icon: 'Ξ' },
      { symbol: 'BNB', name: 'Binance Coin', price: 315.50, change24h: 3.2, icon: '🔶' },
      { symbol: 'ADA', name: 'Cardano', price: 0.52, change24h: -1.8, icon: '🔷' },
      { symbol: 'SOL', name: 'Solana', price: 98.75, change24h: 8.9, icon: '◎' }
    ]);

    setTransactions([
      {
        id: '1',
        type: 'receive',
        amount: 2.5,
        currency: 'YNO',
        timestamp: new Date(Date.now() - 3600000),
        status: 'confirmed',
        hash: '0x1234...5678'
      },
      {
        id: '2',
        type: 'send',
        amount: 0.1,
        currency: 'BTC',
        timestamp: new Date(Date.now() - 7200000),
        status: 'confirmed',
        hash: '0xabcd...efgh'
      },
      {
        id: '3',
        type: 'stake',
        amount: 100,
        currency: 'YNO',
        timestamp: new Date(Date.now() - 86400000),
        status: 'pending',
        hash: '0x9876...5432'
      }
    ]);
  }, []);

  const connectWallet = async () => {
    setIsLoading(true);
    // Simulate wallet connection
    setTimeout(() => {
      setWallet({
        address: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
        balance: 1250.75,
        isConnected: true,
        network: 'mainnet'
      });
      setIsLoading(false);
    }, 2000);
  };

  const disconnectWallet = () => {
    setWallet({
      address: '',
      balance: 0,
      isConnected: false,
      network: 'mainnet'
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full blur-3xl animate-pulse" />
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
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-yellow-400/30">
            <Bitcoin className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-200 font-semibold">🪙 Web 3.0 Cryptocurrency Platform</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              YNO Coin Integration
            </span>
          </h2>
          
          <p className="text-xl text-purple-200 max-w-4xl mx-auto mb-8">
            Experience the future of digital transactions with YNO Coin - Built on Bitcoin standards 
            with advanced Web 3.0 capabilities for seamless global payments 🚀
          </p>

          {/* Hero Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { label: 'Market Cap', value: '$2.5B+', icon: <BarChart3 className="w-6 h-6" /> },
              { label: 'Daily Volume', value: '$150M+', icon: <Activity className="w-6 h-6" /> },
              { label: 'Holders', value: '500K+', icon: <Users className="w-6 h-6" /> },
              { label: 'Networks', value: '15+', icon: <Network className="w-6 h-6" /> }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gradient-to-br from-purple-600/30 to-indigo-600/30 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/20"
              >
                <div className="text-yellow-400 mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-purple-200 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-purple-800/50 to-indigo-800/50 backdrop-blur-sm rounded-3xl border border-purple-400/30 overflow-hidden"
        >
          {/* Wallet Connection Header */}
          <div className="p-8 border-b border-purple-400/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl">
                  <Wallet className="w-8 h-8 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">YNO Wallet</h3>
                  <p className="text-purple-200">Secure Web 3.0 Cryptocurrency Wallet</p>
                </div>
              </div>
              
              {!wallet.isConnected ? (
                <button
                  onClick={connectWallet}
                  disabled={isLoading}
                  className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 disabled:opacity-50 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Wallet className="w-5 h-5" />
                      Connect Wallet
                    </>
                  )}
                </button>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">{wallet.balance.toFixed(2)} YNO</div>
                    <div className="text-purple-200 text-sm">≈ ${(wallet.balance * 45.67).toLocaleString()}</div>
                  </div>
                  <button
                    onClick={disconnectWallet}
                    className="bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-400/30 font-semibold py-2 px-4 rounded-lg transition-all duration-300"
                  >
                    Disconnect
                  </button>
                </div>
              )}
            </div>

            {wallet.isConnected && (
              <div className="mt-6 p-4 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-2xl border border-purple-400/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white font-medium">Connected to {wallet.network}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-purple-200 font-mono text-sm">
                      {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                    </span>
                    <button
                      onClick={() => copyToClipboard(wallet.address)}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      title="Copy wallet address"
                    >
                      <Copy className="w-4 h-4 text-purple-300" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {wallet.isConnected && (
            <>
              {/* Navigation Tabs */}
              <div className="px-8 py-4 border-b border-purple-400/20">
                <div className="flex gap-2">
                  {[
                    { id: 'wallet', label: 'Wallet', icon: <Wallet className="w-4 h-4" /> },
                    { id: 'trade', label: 'Trade', icon: <TrendingUp className="w-4 h-4" /> },
                    { id: 'stake', label: 'Stake', icon: <Coins className="w-4 h-4" /> },
                    { id: 'nft', label: 'NFTs', icon: <Star className="w-4 h-4" /> }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedTab(tab.id as any)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                        selectedTab === tab.id
                          ? 'bg-gradient-to-r from-yellow-600/30 to-orange-600/30 text-yellow-400 border border-yellow-400/30'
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
                {selectedTab === 'wallet' && (
                  <div className="space-y-8">
                    {/* Portfolio Overview */}
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-2xl p-6 border border-yellow-400/20">
                        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                          <PieChart className="w-5 h-5 text-yellow-400" />
                          Portfolio Balance
                        </h4>
                        <div className="text-3xl font-bold text-yellow-400 mb-2">
                          ${(wallet.balance * 45.67).toLocaleString()}
                        </div>
                        <div className="text-green-400 text-sm flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          +12.5% (24h)
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-2xl p-6 border border-purple-400/20">
                        <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                          <Shield className="w-5 h-5 text-purple-400" />
                          Security Status
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-purple-200">2FA Enabled</span>
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-purple-200">Backup Created</span>
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-purple-200">Hardware Wallet</span>
                            <AlertCircle className="w-5 h-5 text-yellow-400" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'Send', icon: <ArrowUpRight className="w-5 h-5" />, color: 'from-red-500 to-pink-500' },
                        { label: 'Receive', icon: <ArrowDownLeft className="w-5 h-5" />, color: 'from-green-500 to-emerald-500' },
                        { label: 'Swap', icon: <RefreshCw className="w-5 h-5" />, color: 'from-blue-500 to-cyan-500' },
                        { label: 'Buy', icon: <CreditCard className="w-5 h-5" />, color: 'from-purple-500 to-indigo-500' }
                      ].map((action, index) => (
                        <motion.button
                          key={action.label}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`bg-gradient-to-r ${action.color} p-4 rounded-2xl text-white font-semibold flex flex-col items-center gap-2 hover:shadow-lg transition-all duration-300`}
                        >
                          {action.icon}
                          {action.label}
                        </motion.button>
                      ))}
                    </div>

                    {/* Recent Transactions */}
                    <div>
                      <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-purple-400" />
                        Recent Transactions
                      </h4>
                      <div className="space-y-4">
                        {transactions.map((tx) => (
                          <div
                            key={tx.id}
                            className="bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-2xl p-4 border border-purple-400/20 flex items-center justify-between"
                          >
                            <div className="flex items-center gap-4">
                              <div className={`p-3 rounded-xl ${
                                tx.type === 'send' ? 'bg-red-500/20 text-red-400' :
                                tx.type === 'receive' ? 'bg-green-500/20 text-green-400' :
                                tx.type === 'stake' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-blue-500/20 text-blue-400'
                              }`}>
                                {tx.type === 'send' && <ArrowUpRight className="w-5 h-5" />}
                                {tx.type === 'receive' && <ArrowDownLeft className="w-5 h-5" />}
                                {tx.type === 'stake' && <Coins className="w-5 h-5" />}
                                {tx.type === 'swap' && <RefreshCw className="w-5 h-5" />}
                              </div>
                              <div>
                                <div className="text-white font-medium capitalize">{tx.type} {tx.currency}</div>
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

                {selectedTab === 'trade' && (
                  <div className="space-y-8">
                    <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <TrendingUp className="w-6 h-6 text-yellow-400" />
                      Cryptocurrency Trading
                    </h4>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {cryptoPrices.map((crypto, index) => (
                        <motion.div
                          key={crypto.symbol}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="bg-gradient-to-br from-purple-600/30 to-indigo-600/30 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/20 hover:scale-105 transition-all duration-300 cursor-pointer"
                        >
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{crypto.icon}</span>
                              <div>
                                <div className="text-white font-bold">{crypto.symbol}</div>
                                <div className="text-purple-200 text-sm">{crypto.name}</div>
                              </div>
                            </div>
                            <ExternalLink className="w-4 h-4 text-purple-300" />
                          </div>
                          
                          <div className="text-2xl font-bold text-white mb-2">
                            ${crypto.price.toLocaleString()}
                          </div>
                          
                          <div className={`flex items-center gap-1 text-sm ${
                            crypto.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                          }`}>
                            <TrendingUp className={`w-4 h-4 ${crypto.change24h < 0 ? 'rotate-180' : ''}`} />
                            {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h}%
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedTab === 'stake' && (
                  <div className="space-y-8">
                    <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <Coins className="w-6 h-6 text-yellow-400" />
                      YNO Staking Rewards
                    </h4>
                    
                    <div className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-2xl p-8 border border-yellow-400/20">
                      <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-yellow-400 mb-2">12.5%</div>
                          <div className="text-white">Annual Yield</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-yellow-400 mb-2">30 Days</div>
                          <div className="text-white">Lock Period</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-yellow-400 mb-2">1,000+</div>
                          <div className="text-white">Min. Stake</div>
                        </div>
                      </div>
                      
                      <div className="mt-8 text-center">
                        <button className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105">
                          Start Staking
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {selectedTab === 'nft' && (
                  <div className="space-y-8">
                    <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <Star className="w-6 h-6 text-yellow-400" />
                      YNO NFT Collection
                    </h4>
                    
                    <div className="text-center py-16">
                      <div className="text-6xl mb-4">🎨</div>
                      <div className="text-2xl font-bold text-white mb-4">NFT Marketplace Coming Soon</div>
                      <div className="text-purple-200 max-w-2xl mx-auto">
                        Discover, collect, and trade unique digital assets on the YNO blockchain. 
                        Our NFT marketplace will feature exclusive collections from top artists worldwide.
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            {
              title: 'BTC Standard',
              description: 'Built on proven Bitcoin blockchain technology',
              icon: <Bitcoin className="w-8 h-8" />,
              color: 'from-yellow-500 to-orange-500'
            },
            {
              title: 'Web 3.0 Ready',
              description: 'Next-generation decentralized applications',
              icon: <Globe className="w-8 h-8" />,
              color: 'from-blue-500 to-cyan-500'
            },
            {
              title: 'Lightning Fast',
              description: 'Sub-second transaction confirmations',
              icon: <Zap className="w-8 h-8" />,
              color: 'from-purple-500 to-pink-500'
            },
            {
              title: 'Bank-Grade Security',
              description: 'Military-grade encryption and security',
              icon: <Shield className="w-8 h-8" />,
              color: 'from-green-500 to-emerald-500'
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
        </motion.div>
      </div>
    </section>
  );
};

export default YNOCoinIntegration;