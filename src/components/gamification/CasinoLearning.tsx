'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Star, 
  Zap, 
  Target, 
  Award, 
  Crown, 
  Gem, 
  Coins, 
  Dice1, 
  Dice2, 
  Dice3, 
  Dice4, 
  Dice5, 
  Dice6, 
  Spade, 
  Heart, 
  Diamond, 
  Club, 
  TrendingUp, 
  BarChart3, 
  Activity, 
  Clock, 
  Calendar, 
  Users, 
  Globe, 
  Brain, 
  BookOpen, 
  GraduationCap, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Info, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Settings, 
  HelpCircle, 
  Gift, 
  Sparkles, 
  Flame, 
  Rocket, 
  Medal, 
  Shield, 
  Sword, 
  Wand2, 
  Gamepad2, 
  Joystick, 
  MousePointer, 
  Smartphone, 
  Monitor, 
  Headphones, 
  Camera, 
  Mic, 
  Speaker, 
  Wifi, 
  Battery, 
  Signal, 
  Bluetooth, 
  Usb, 
  HardDrive, 
  Cpu, 
  MemoryStick, 
  Power, 
  Plug, 
  Cable, 
  Router, 
  Server, 
  Database, 
  Cloud, 
  Download, 
  Upload, 
  Share2, 
  Link, 
  Copy, 
  Clipboard, 
  FileText, 
  File, 
  Folder, 
  Archive, 
  Package, 
  Box, 
  ShoppingCart, 
  CreditCard, 
  DollarSign, 
  Euro, 
  PoundSterling, 
  Bitcoin, 
  Banknote, 
  Wallet, 
  PiggyBank, 
  TrendingDown, 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight, 
  ChevronUp, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  MoreHorizontal, 
  MoreVertical, 
  Menu, 
  X, 
  Plus, 
  Minus, 
  Equal, 
  Percent, 
  Hash, 
  AtSign, 
  Asterisk, 
  Slash, 
  Ampersand, 
  Quote
} from 'lucide-react';

interface GameSession {
  id: string;
  name: string;
  type: 'quiz' | 'slot' | 'poker' | 'roulette' | 'blackjack' | 'wheel';
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  minBet: number;
  maxBet: number;
  jackpot: number;
  players: number;
  winRate: number;
  description: string;
  icon: React.ReactNode;
  color: string;
  unlocked: boolean;
  featured: boolean;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  unlockedDate?: Date;
}

interface LeaderboardEntry {
  rank: number;
  username: string;
  avatar: string;
  points: number;
  level: number;
  country: string;
  winRate: number;
  gamesPlayed: number;
}

interface UserStats {
  level: number;
  experience: number;
  experienceToNext: number;
  totalPoints: number;
  coins: number;
  gems: number;
  winRate: number;
  gamesPlayed: number;
  achievements: number;
  streak: number;
  rank: number;
  totalWinnings: number;
}

const CasinoLearning: React.FC = () => {
  const [activeTab, setActiveTab] = useState('games');
  const [selectedGame, setSelectedGame] = useState<GameSession | null>(null);
  const [userStats, setUserStats] = useState<UserStats>({
    level: 12,
    experience: 8750,
    experienceToNext: 1250,
    totalPoints: 45680,
    coins: 12500,
    gems: 89,
    winRate: 73.2,
    gamesPlayed: 156,
    achievements: 23,
    streak: 7,
    rank: 47,
    totalWinnings: 89750
  });
  const [gameSessions, setGameSessions] = useState<GameSession[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showJackpotAlert, setShowJackpotAlert] = useState(false);

  const tabs = [
    { id: 'games', label: 'Casino Games', icon: <Gamepad2 className="w-5 h-5" /> },
    { id: 'achievements', label: 'Achievements', icon: <Trophy className="w-5 h-5" /> },
    { id: 'leaderboard', label: 'Leaderboard', icon: <Crown className="w-5 h-5" /> },
    { id: 'rewards', label: 'Rewards', icon: <Gift className="w-5 h-5" /> }
  ];

  useEffect(() => {
    // Initialize game sessions
    setGameSessions([
      {
        id: 'visa-slots',
        name: 'Visa Victory Slots',
        type: 'slot',
        category: 'Visa Knowledge',
        difficulty: 'beginner',
        minBet: 10,
        maxBet: 500,
        jackpot: 50000,
        players: 234,
        winRate: 68.5,
        description: 'Spin the reels and match visa types to win big while learning immigration requirements!',
        icon: <Dice1 className="w-6 h-6" />,
        color: 'from-green-500 to-emerald-500',
        unlocked: true,
        featured: true
      },
      {
        id: 'immigration-poker',
        name: 'Immigration Poker',
        type: 'poker',
        category: 'Immigration Law',
        difficulty: 'advanced',
        minBet: 50,
        maxBet: 1000,
        jackpot: 125000,
        players: 89,
        winRate: 45.2,
        description: 'Play Texas Hold\'em while answering immigration law questions to stay in the game!',
        icon: <Spade className="w-6 h-6" />,
        color: 'from-purple-500 to-indigo-500',
        unlocked: true,
        featured: false
      },
      {
        id: 'country-roulette',
        name: 'Country Roulette',
        type: 'roulette',
        category: 'Geography',
        difficulty: 'intermediate',
        minBet: 25,
        maxBet: 750,
        jackpot: 75000,
        players: 156,
        winRate: 52.8,
        description: 'Bet on countries and learn their immigration policies in this exciting roulette game!',
        icon: <Target className="w-6 h-6" />,
        color: 'from-red-500 to-pink-500',
        unlocked: true,
        featured: true
      },
      {
        id: 'document-blackjack',
        name: 'Document Blackjack',
        type: 'blackjack',
        category: 'Documentation',
        difficulty: 'intermediate',
        minBet: 20,
        maxBet: 600,
        jackpot: 60000,
        players: 78,
        winRate: 58.9,
        description: 'Get as close to 21 as possible while collecting the right immigration documents!',
        icon: <Heart className="w-6 h-6" />,
        color: 'from-blue-500 to-cyan-500',
        unlocked: true,
        featured: false
      },
      {
        id: 'fortune-wheel',
        name: 'Fortune Wheel',
        type: 'wheel',
        category: 'General Knowledge',
        difficulty: 'beginner',
        minBet: 5,
        maxBet: 200,
        jackpot: 25000,
        players: 312,
        winRate: 72.1,
        description: 'Spin the wheel of fortune and answer immigration questions to multiply your winnings!',
        icon: <Zap className="w-6 h-6" />,
        color: 'from-yellow-500 to-orange-500',
        unlocked: true,
        featured: false
      },
      {
        id: 'expert-quiz',
        name: 'Expert Quiz Arena',
        type: 'quiz',
        category: 'Expert Level',
        difficulty: 'expert',
        minBet: 100,
        maxBet: 2000,
        jackpot: 200000,
        players: 45,
        winRate: 32.4,
        description: 'The ultimate challenge for immigration experts. High stakes, high rewards!',
        icon: <Crown className="w-6 h-6" />,
        color: 'from-amber-500 to-yellow-500',
        unlocked: false,
        featured: true
      }
    ]);

    // Initialize achievements
    setAchievements([
      {
        id: 'first-win',
        name: 'First Victory',
        description: 'Win your first game',
        icon: '🏆',
        rarity: 'common',
        points: 100,
        progress: 1,
        maxProgress: 1,
        unlocked: true,
        unlockedDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
      },
      {
        id: 'visa-expert',
        name: 'Visa Expert',
        description: 'Answer 100 visa-related questions correctly',
        icon: '📋',
        rarity: 'rare',
        points: 500,
        progress: 87,
        maxProgress: 100,
        unlocked: false
      },
      {
        id: 'jackpot-winner',
        name: 'Jackpot Winner',
        description: 'Hit a jackpot in any game',
        icon: '💎',
        rarity: 'epic',
        points: 2000,
        progress: 0,
        maxProgress: 1,
        unlocked: false
      },
      {
        id: 'immigration-master',
        name: 'Immigration Master',
        description: 'Reach level 50 and complete all expert challenges',
        icon: '👑',
        rarity: 'legendary',
        points: 10000,
        progress: 12,
        maxProgress: 50,
        unlocked: false
      },
      {
        id: 'streak-champion',
        name: 'Streak Champion',
        description: 'Maintain a 30-day learning streak',
        icon: '🔥',
        rarity: 'epic',
        points: 1500,
        progress: 7,
        maxProgress: 30,
        unlocked: false
      },
      {
        id: 'high-roller',
        name: 'High Roller',
        description: 'Place bets totaling 100,000 coins',
        icon: '💰',
        rarity: 'rare',
        points: 750,
        progress: 45600,
        maxProgress: 100000,
        unlocked: false
      }
    ]);

    // Initialize leaderboard
    setLeaderboard([
      {
        rank: 1,
        username: 'ImmigrationPro',
        avatar: '/avatars/user1.jpg',
        points: 125680,
        level: 28,
        country: 'Canada',
        winRate: 89.2,
        gamesPlayed: 456
      },
      {
        rank: 2,
        username: 'VisaVirtuoso',
        avatar: '/avatars/user2.jpg',
        points: 118950,
        level: 26,
        country: 'Australia',
        winRate: 85.7,
        gamesPlayed: 389
      },
      {
        rank: 3,
        username: 'BorderBoss',
        avatar: '/avatars/user3.jpg',
        points: 112340,
        level: 25,
        country: 'USA',
        winRate: 82.4,
        gamesPlayed: 423
      },
      {
        rank: 4,
        username: 'DocumentDynamo',
        avatar: '/avatars/user4.jpg',
        points: 98750,
        level: 23,
        country: 'UK',
        winRate: 78.9,
        gamesPlayed: 367
      },
      {
        rank: 5,
        username: 'PolicyPundit',
        avatar: '/avatars/user5.jpg',
        points: 89650,
        level: 21,
        country: 'Germany',
        winRate: 76.3,
        gamesPlayed: 298
      }
    ]);

    // Show jackpot alert occasionally
    const jackpotTimer = setTimeout(() => {
      setShowJackpotAlert(true);
      setTimeout(() => setShowJackpotAlert(false), 5000);
    }, 3000);

    return () => clearTimeout(jackpotTimer);
  }, []);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-500 to-gray-600';
      case 'rare': return 'from-blue-500 to-blue-600';
      case 'epic': return 'from-purple-500 to-purple-600';
      case 'legendary': return 'from-yellow-500 to-orange-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-400 bg-green-500/20';
      case 'intermediate': return 'text-yellow-400 bg-yellow-500/20';
      case 'advanced': return 'text-orange-400 bg-orange-500/20';
      case 'expert': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-indigo-400/5 to-pink-400/5 rounded-full blur-3xl" />
      </div>

      {/* Jackpot Alert */}
      {showJackpotAlert && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 rounded-2xl shadow-2xl border border-yellow-400/30"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 animate-spin" />
            <div>
              <div className="font-bold text-lg">🎰 MEGA JACKPOT ALERT! 🎰</div>
              <div className="text-sm opacity-90">Someone just won $125,000 in Immigration Poker!</div>
            </div>
            <Sparkles className="w-6 h-6 animate-spin" />
          </div>
        </motion.div>
      )}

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
            <Trophy className="w-6 h-6 text-yellow-400" />
            <span className="text-yellow-400 font-semibold">Casino-Level Immigration Learning</span>
            <Dice1 className="w-6 h-6 text-yellow-400" />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Immigration Casino
            </span>
            <br />
            <span className="text-white text-3xl md:text-4xl">Learn • Play • Win</span>
          </h2>
          
          <p className="text-xl text-purple-200 max-w-4xl mx-auto mb-8">
            Master immigration knowledge through thrilling casino games. Real learning, real rewards, real excitement! 🎰✨
          </p>

          {/* User Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {[
              { label: 'Level', value: userStats.level.toString(), icon: <Crown className="w-5 h-5" />, color: 'text-yellow-400' },
              { label: 'Coins', value: userStats.coins.toLocaleString(), icon: <Coins className="w-5 h-5" />, color: 'text-green-400' },
              { label: 'Gems', value: userStats.gems.toString(), icon: <Gem className="w-5 h-5" />, color: 'text-purple-400' },
              { label: 'Win Rate', value: `${userStats.winRate}%`, icon: <TrendingUp className="w-5 h-5" />, color: 'text-blue-400' },
              { label: 'Rank', value: `#${userStats.rank}`, icon: <Medal className="w-5 h-5" />, color: 'text-orange-400' },
              { label: 'Streak', value: `${userStats.streak} days`, icon: <Flame className="w-5 h-5" />, color: 'text-red-400' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gradient-to-br from-purple-800/50 to-indigo-800/50 backdrop-blur-sm rounded-2xl p-4 border border-purple-400/30"
              >
                <div className={`${stat.color} mb-2`}>{stat.icon}</div>
                <div className={`text-lg font-bold ${stat.color} mb-1`}>{stat.value}</div>
                <div className="text-purple-200 text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Casino Interface */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-purple-800/30 to-indigo-800/30 backdrop-blur-xl rounded-3xl border border-purple-400/20 overflow-hidden"
        >
          {/* Tab Navigation */}
          <div className="border-b border-purple-400/20">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-yellow-400 border-b-2 border-yellow-400 bg-yellow-400/10'
                      : 'text-purple-200 hover:bg-white/10'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-2 px-6 py-4">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="p-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 transition-all duration-300"
                  title={soundEnabled ? 'Disable sound' : 'Enable sound'}
                  aria-label={soundEnabled ? 'Disable sound' : 'Enable sound'}
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4 text-purple-400" /> : <VolumeX className="w-4 h-4 text-purple-400" />}
                </button>
                <button
                  className="p-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 transition-all duration-300"
                  title="Settings"
                  aria-label="Open settings"
                >
                  <Settings className="w-4 h-4 text-purple-400" />
                </button>
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'games' && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                    <Gamepad2 className="w-8 h-8 text-yellow-400" />
                    Casino Games
                  </h3>
                  <p className="text-purple-200 max-w-3xl mx-auto">
                    Choose your game and start learning immigration knowledge while having fun and winning rewards!
                  </p>
                </div>

                {/* Featured Games */}
                <div className="mb-8">
                  <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <Star className="w-6 h-6 text-yellow-400" />
                    Featured Games
                  </h4>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {gameSessions.filter(game => game.featured).map((game, index) => (
                      <motion.div
                        key={game.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className={`relative bg-gradient-to-br ${game.color}/20 rounded-2xl p-6 border border-yellow-400/30 hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden`}
                        onClick={() => setSelectedGame(game)}
                      >
                        {/* Sparkle Effect */}
                        <div className="absolute top-2 right-2">
                          <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
                        </div>
                        
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`p-3 rounded-xl bg-gradient-to-r ${game.color} text-white`}>
                            {game.icon}
                          </div>
                          <div className="flex-1">
                            <h5 className="text-lg font-bold text-white mb-1">{game.name}</h5>
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getDifficultyColor(game.difficulty)}`}>
                                {game.difficulty}
                              </span>
                              <span className="text-purple-200 text-sm">{game.category}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-purple-200 text-sm mb-4">{game.description}</p>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="text-center">
                            <div className="text-lg font-bold text-yellow-400">${game.jackpot.toLocaleString()}</div>
                            <div className="text-yellow-200 text-xs">Jackpot</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-green-400">{game.winRate}%</div>
                            <div className="text-green-200 text-xs">Win Rate</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-1 text-purple-200 text-sm">
                            <Users className="w-4 h-4" />
                            {game.players} playing
                          </div>
                          <div className="text-purple-200 text-sm">
                            ${game.minBet} - ${game.maxBet}
                          </div>
                        </div>

                        <button 
                          className={`w-full font-bold py-3 px-6 rounded-xl transition-all duration-300 ${
                            game.unlocked
                              ? `bg-gradient-to-r ${game.color} hover:scale-105 text-white shadow-lg`
                              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                          }`}
                          disabled={!game.unlocked}
                        >
                          {game.unlocked ? 'Play Now' : 'Locked'}
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* All Games */}
                <div>
                  <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <Dice1 className="w-6 h-6 text-purple-400" />
                    All Games
                  </h4>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {gameSessions.filter(game => !game.featured).map((game, index) => (
                      <motion.div
                        key={game.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className={`bg-gradient-to-br ${game.color}/20 rounded-2xl p-6 border border-purple-400/20 hover:scale-105 transition-all duration-300 cursor-pointer ${!game.unlocked ? 'opacity-60' : ''}`}
                        onClick={() => game.unlocked && setSelectedGame(game)}
                      >
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`p-3 rounded-xl bg-gradient-to-r ${game.color} text-white ${!game.unlocked ? 'grayscale' : ''}`}>
                            {game.icon}
                          </div>
                          <div className="flex-1">
                            <h5 className="text-lg font-bold text-white mb-1">{game.name}</h5>
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getDifficultyColor(game.difficulty)}`}>
                                {game.difficulty}
                              </span>
                              <span className="text-purple-200 text-sm">{game.category}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-purple-200 text-sm mb-4">{game.description}</p>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="text-center">
                            <div className="text-lg font-bold text-yellow-400">${game.jackpot.toLocaleString()}</div>
                            <div className="text-yellow-200 text-xs">Jackpot</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-green-400">{game.winRate}%</div>
                            <div className="text-green-200 text-xs">Win Rate</div>
                          </div>
                        </div>

                        <button 
                          className={`w-full font-bold py-3 px-6 rounded-xl transition-all duration-300 ${
                            game.unlocked
                              ? `bg-gradient-to-r ${game.color} hover:scale-105 text-white`
                              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                          }`}
                          disabled={!game.unlocked}
                        >
                          {game.unlocked ? 'Play Now' : 'Locked'}
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                    <Trophy className="w-8 h-8 text-yellow-400" />
                    Achievements
                  </h3>
                  <p className="text-purple-200 max-w-3xl mx-auto">
                    Unlock achievements as you progress through your immigration learning journey
                  </p>
                </div>

                {/* Achievement Stats */}
                <div className="grid md:grid-cols-4 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 rounded-2xl p-6 border border-yellow-400/20 text-center">
                    <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-yellow-400 mb-1">{achievements.filter(a => a.unlocked).length}</div>
                    <div className="text-yellow-200 text-sm">Unlocked</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-2xl p-6 border border-purple-400/20 text-center">
                    <Star className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-400 mb-1">{achievements.reduce((sum, a) => sum + (a.unlocked ? a.points : 0), 0)}</div>
                    <div className="text-purple-200 text-sm">Points Earned</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-2xl p-6 border border-blue-400/20 text-center">
                    <Target className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-400 mb-1">{Math.round((achievements.filter(a => a.unlocked).length / achievements.length) * 100)}%</div>
                    <div className="text-blue-200 text-sm">Completion</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-2xl p-6 border border-green-400/20 text-center">
                    <Award className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-400 mb-1">{achievements.filter(a => a.rarity === 'legendary' && a.unlocked).length}</div>
                    <div className="text-green-200 text-sm">Legendary</div>
                  </div>
                </div>

                {/* Achievement Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className={`rounded-2xl p-6 border transition-all duration-300 ${
                        achievement.unlocked 
                          ? `bg-gradient-to-br ${getRarityColor(achievement.rarity)}/20 border-yellow-400/30 hover:scale-105` 
                          : 'bg-gradient-to-br from-gray-800/30 to-gray-900/30 border-gray-600/20 opacity-75'
                      }`}
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`text-4xl ${achievement.unlocked ? '' : 'grayscale'}`}>
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-lg font-bold text-white">{achievement.name}</h4>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400" />
                              <span className="text-yellow-400 font-bold">{achievement.points}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2 py-1 rounded-lg text-xs font-medium bg-gradient-to-r ${getRarityColor(achievement.rarity)} text-white`}>
                              {achievement.rarity}
                            </span>
                            {achievement.unlocked && achievement.unlockedDate && (
                              <span className="text-green-400 text-xs">
                                Unlocked {achievement.unlockedDate.toLocaleDateString()}
                              </span>
                            )}
                          </div>
                          <p className="text-purple-200 text-sm mb-4">{achievement.description}</p>
                        </div>
                      </div>

                      {!achievement.unlocked && (
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white text-sm">Progress</span>
                            <span className="text-purple-400 text-sm font-medium">
                              {achievement.progress}/{achievement.maxProgress}
                            </span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className={`bg-gradient-to-r ${getRarityColor(achievement.rarity)} h-2 rounded-full transition-all duration-500`}
                              style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className={`text-center py-2 px-4 rounded-lg font-medium ${
                        achievement.unlocked 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-gray-600/20 text-gray-400'
                      }`}>
                        {achievement.unlocked ? 'Unlocked' : 'In Progress'}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'leaderboard' && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                    <Crown className="w-8 h-8 text-yellow-400" />
                    Global Leaderboard
                  </h3>
                  <p className="text-purple-200 max-w-3xl mx-auto">
                    Compete with immigration learners from around the world
                  </p>
                </div>

                {/* Your Rank */}
                <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-6 border border-blue-400/20 mb-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        You
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">Your Current Rank</h4>
                        <div className="flex items-center gap-4 text-sm text-purple-200">
                          <span>Level {userStats.level}</span>
                          <span>{userStats.totalPoints.toLocaleString()} points</span>
                          <span>{userStats.winRate}% win rate</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-blue-400">#{userStats.rank}</div>
                      <div className="text-blue-200 text-sm">Global Rank</div>
                    </div>
                  </div>
                </div>

                {/* Top Players */}
                <div className="space-y-4">
                  {leaderboard.map((player, index) => (
                    <motion.div
                      key={player.rank}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className={`rounded-2xl p-6 border transition-all duration-300 hover:scale-105 ${
                        player.rank <= 3 
                          ? 'bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border-yellow-400/30' 
                          : 'bg-gradient-to-br from-purple-800/30 to-indigo-800/30 border-purple-400/20'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`flex items-center justify-center w-12 h-12 rounded-full font-bold text-lg ${
                          player.rank === 1 ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' :
                          player.rank === 2 ? 'bg-gradient-to-r from-gray-400 to-gray-500 text-white' :
                          player.rank === 3 ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white' :
                          'bg-gradient-to-r from-purple-500 to-indigo-500 text-white'
                        }`}>
                          {player.rank <= 3 ? (
                            player.rank === 1 ? '👑' : player.rank === 2 ? '🥈' : '🥉'
                          ) : (
                            player.rank
                          )}
                        </div>
                        
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                          {player.username.substring(0, 2).toUpperCase()}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-lg font-bold text-white">{player.username}</h4>
                            <span className="text-purple-200 text-sm">from {player.country}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-purple-200">
                            <span>Level {player.level}</span>
                            <span>{player.gamesPlayed} games</span>
                            <span>{player.winRate}% win rate</span>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-2xl font-bold text-yellow-400">{player.points.toLocaleString()}</div>
                          <div className="text-yellow-200 text-sm">points</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'rewards' && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                    <Gift className="w-8 h-8 text-pink-400" />
                    Rewards & Prizes
                  </h3>
                  <p className="text-purple-200 max-w-3xl mx-auto">
                    Redeem your points and coins for amazing real-world rewards
                  </p>
                </div>

                {/* Daily Rewards */}
                <div className="bg-gradient-to-r from-pink-600/20 to-purple-600/20 rounded-2xl p-6 border border-pink-400/20 mb-8">
                  <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-pink-400" />
                    Daily Login Rewards
                  </h4>
                  <div className="grid grid-cols-7 gap-4">
                    {Array.from({ length: 7 }, (_, i) => (
                      <div
                        key={i}
                        className={`text-center p-4 rounded-xl border transition-all duration-300 ${
                          i < userStats.streak 
                            ? 'bg-green-500/20 border-green-400/30' 
                            : i === userStats.streak 
                            ? 'bg-yellow-500/20 border-yellow-400/30 animate-pulse' 
                            : 'bg-gray-600/20 border-gray-500/30'
                        }`}
                      >
                        <div className="text-2xl mb-2">
                          {i === 0 ? '🪙' : i === 1 ? '💎' : i === 2 ? '🎁' : i === 3 ? '⭐' : i === 4 ? '🏆' : i === 5 ? '👑' : '💰'}
                        </div>
                        <div className="text-white font-bold text-sm">Day {i + 1}</div>
                        <div className="text-purple-200 text-xs">
                          {i === 0 ? '100 coins' : i === 1 ? '5 gems' : i === 2 ? 'Mystery box' : i === 3 ? '200 points' : i === 4 ? 'Achievement' : i === 5 ? 'VIP status' : 'Jackpot ticket'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reward Categories */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: 'Immigration Consultation',
                      description: 'Free 1-hour consultation with certified immigration lawyer',
                      cost: '50,000 points',
                      icon: '👨‍💼',
                      color: 'from-blue-500 to-cyan-500',
                      available: true
                    },
                    {
                      title: 'Document Review Service',
                      description: 'Professional review of your immigration documents',
                      cost: '25,000 points',
                      icon: '📋',
                      color: 'from-green-500 to-emerald-500',
                      available: true
                    },
                    {
                      title: 'Language Test Voucher',
                      description: 'IELTS or TOEFL test voucher worth $200',
                      cost: '75,000 points',
                      icon: '📝',
                      color: 'from-purple-500 to-indigo-500',
                      available: false
                    },
                    {
                      title: 'Premium App Access',
                      description: '6 months of premium features and exclusive content',
                      cost: '15,000 points',
                      icon: '⭐',
                      color: 'from-yellow-500 to-orange-500',
                      available: true
                    },
                    {
                      title: 'Immigration Course',
                      description: 'Complete online immigration course certification',
                      cost: '100,000 points',
                      icon: '🎓',
                      color: 'from-red-500 to-pink-500',
                      available: false
                    },
                    {
                      title: 'Cash Prize',
                      description: '$500 cash prize for top performers',
                      cost: '200,000 points',
                      icon: '💰',
                      color: 'from-amber-500 to-yellow-500',
                      available: true
                    }
                  ].map((reward, index) => (
                    <motion.div
                      key={reward.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className={`rounded-2xl p-6 border transition-all duration-300 hover:scale-105 ${
                        reward.available 
                          ? `bg-gradient-to-br ${reward.color}/20 border-purple-400/20 cursor-pointer` 
                          : 'bg-gradient-to-br from-gray-800/30 to-gray-900/30 border-gray-600/20 opacity-60'
                      }`}
                    >
                      <div className="text-center mb-4">
                        <div className={`text-6xl mb-4 ${reward.available ? '' : 'grayscale'}`}>
                          {reward.icon}
                        </div>
                        <h4 className="text-xl font-bold text-white mb-2">{reward.title}</h4>
                        <p className="text-purple-200 text-sm mb-4">{reward.description}</p>
                      </div>

                      <div className="text-center mb-4">
                        <div className={`text-2xl font-bold mb-2 ${
                          reward.available ? `bg-gradient-to-r ${reward.color} bg-clip-text text-transparent` : 'text-gray-400'
                        }`}>
                          {reward.cost}
                        </div>
                        <div className="text-purple-200 text-sm">Required Points</div>
                      </div>

                      <button 
                        className={`w-full font-bold py-3 px-6 rounded-xl transition-all duration-300 ${
                          reward.available
                            ? `bg-gradient-to-r ${reward.color} hover:scale-105 text-white`
                            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        }`}
                        disabled={!reward.available}
                      >
                        {reward.available ? 'Redeem Now' : 'Coming Soon'}
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CasinoLearning;