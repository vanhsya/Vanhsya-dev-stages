'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Ticket, 
  Star, 
  Gift, 
  Trophy, 
  Heart, 
  Zap, 
  CreditCard, 
  Shield, 
  Clock, 
  Users, 
  DollarSign, 
  CheckCircle, 
  AlertCircle, 
  Info,
  Crown,
  Sparkles,
  Target,
  Award,
  FileText,
  Lock,
  Eye,
  TrendingUp,
  ShoppingCart,
  Timer,
  X
} from 'lucide-react';

interface PrizeTier {
  id: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  name: string;
  description: string;
  value: number;
  displayValue: string;
  probability: number;
  color: string;
  icon: string;
  services: string[];
  eligibility: string[];
}

interface TicketPurchase {
  id: string;
  ticketNumber: string;
  purchaseDate: Date;
  drawDate: Date;
  status: 'active' | 'drawn' | 'won' | 'expired';
  tier?: PrizeTier;
}

interface UserStats {
  totalTickets: number;
  totalSpent: number;
  winnings: number;
  participationLevel: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
}

const prizeTiers: PrizeTier[] = [
  {
    id: 'bronze-1',
    tier: 'bronze',
    name: 'Document Review Service',
    description: 'Professional review of your immigration documents',
    value: 299,
    displayValue: '$299',
    probability: 25,
    color: 'from-amber-600 to-orange-700',
    icon: '📋',
    services: ['Document verification', 'Error identification', 'Improvement suggestions'],
    eligibility: ['Any ticket holder', 'No minimum purchase required']
  },
  {
    id: 'bronze-2',
    tier: 'bronze',
    name: 'IELTS Preparation Kit',
    description: 'Complete IELTS study materials and practice tests',
    value: 199,
    displayValue: '$199',
    probability: 20,
    color: 'from-amber-600 to-orange-700',
    icon: '📚',
    services: ['Study materials', 'Practice tests', '30-day access'],
    eligibility: ['Any ticket holder', 'Digital delivery']
  },
  {
    id: 'silver-1',
    tier: 'silver',
    name: 'Visa Consultation Package',
    description: 'One-on-one consultation with immigration expert',
    value: 599,
    displayValue: '$599',
    probability: 15,
    color: 'from-gray-400 to-gray-600',
    icon: '🎯',
    services: ['60-minute consultation', 'Personalized strategy', 'Follow-up email'],
    eligibility: ['Minimum 2 tickets', 'Valid for 6 months']
  },
  {
    id: 'silver-2',
    tier: 'silver',
    name: 'Express Document Processing',
    description: 'Priority processing for all your documents',
    value: 799,
    displayValue: '$799',
    probability: 12,
    color: 'from-gray-400 to-gray-600',
    icon: '⚡',
    services: ['48-hour processing', 'Priority support', 'Express delivery'],
    eligibility: ['Minimum 3 tickets', 'Active application required']
  },
  {
    id: 'gold-1',
    tier: 'gold',
    name: 'Premium Service Upgrade',
    description: 'Complete upgrade to premium immigration services',
    value: 1499,
    displayValue: '$1,499',
    probability: 10,
    color: 'from-yellow-400 to-yellow-600',
    icon: '👑',
    services: ['Premium processing', 'Dedicated advisor', 'Priority support'],
    eligibility: ['Minimum 5 tickets', 'Premium eligibility check']
  },
  {
    id: 'platinum-1',
    tier: 'platinum',
    name: 'Complete Immigration Package',
    description: 'End-to-end immigration service with guarantee',
    value: 2999,
    displayValue: '$2,999',
    probability: 8,
    color: 'from-purple-400 to-purple-600',
    icon: '🏆',
    services: ['Full service package', 'Success guarantee', 'VIP treatment'],
    eligibility: ['Minimum 10 tickets', 'Qualification assessment']
  },
  {
    id: 'diamond-1',
    tier: 'diamond',
    name: 'VIP Concierge Service',
    description: 'Ultimate immigration experience with personal concierge',
    value: 4999,
    displayValue: '$4,999',
    probability: 5,
    color: 'from-blue-400 to-blue-600',
    icon: '💎',
    services: ['Personal concierge', 'Expedited processing', 'Travel arrangements'],
    eligibility: ['Minimum 20 tickets', 'VIP membership']
  },
  {
    id: 'mega-prize',
    tier: 'diamond',
    name: 'Dream Migration Package',
    description: 'Complete migration solution including relocation support',
    value: 9999,
    displayValue: '$9,999',
    probability: 2,
    color: 'from-pink-400 to-pink-600',
    icon: '🌟',
    services: ['Complete migration', 'Relocation support', 'First-year assistance'],
    eligibility: ['Minimum 50 tickets', 'Special qualification']
  }
];

const TICKET_PRICE = 25;
const MAX_TICKETS_PER_PURCHASE = 100;
const DAILY_LIMIT = 500;
const MONTHLY_LIMIT = 2000;

export default function TakeOnePromotionalPlatform() {
  const [selectedPrize, setSelectedPrize] = useState<PrizeTier | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [participantCount, setParticipantCount] = useState(18947);
  const [timeLeft, setTimeLeft] = useState({
    days: 15,
    hours: 8,
    minutes: 42,
    seconds: 18
  });

  // Purchase states
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [ticketQuantity, setTicketQuantity] = useState(1);
  const [purchasing, setPurchasing] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [userTickets, setUserTickets] = useState<TicketPurchase[]>([]);
  const [userStats, setUserStats] = useState<UserStats>({
    totalTickets: 0,
    totalSpent: 0,
    winnings: 0,
    participationLevel: 'bronze'
  });

  // Modal states
  const [showTerms, setShowTerms] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showPrizeDetails, setShowPrizeDetails] = useState(false);
  const [selectedTierForDetails, setSelectedTierForDetails] = useState<PrizeTier | null>(null);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate participant count increase
  useEffect(() => {
    const interval = setInterval(() => {
      setParticipantCount(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleTicketDraw = async () => {
    setIsSpinning(true);
    setShowResult(false);
    
    // Simulate lottery draw with weighted probabilities
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const random = Math.random() * 100;
    let cumulativeProbability = 0;
    let selectedPrize = prizeTiers[0];
    
    for (const prize of prizeTiers) {
      cumulativeProbability += prize.probability;
      if (random <= cumulativeProbability) {
        selectedPrize = prize;
        break;
      }
    }
    
    setSelectedPrize(selectedPrize);
    setIsSpinning(false);
    setShowResult(true);
  };

  const handlePurchaseTickets = async () => {
    if (purchasing) return;
    
    setPurchasing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate new tickets
    const newTickets: TicketPurchase[] = [];
    for (let i = 0; i < ticketQuantity; i++) {
      const ticketNumber = `TK-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
      newTickets.push({
        id: `ticket-${Date.now()}-${i}`,
        ticketNumber,
        purchaseDate: new Date(),
        drawDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        status: 'active'
      });
    }
    
    setUserTickets(prev => [...prev, ...newTickets]);
    setUserStats(prev => ({
      ...prev,
      totalTickets: prev.totalTickets + ticketQuantity,
      totalSpent: prev.totalSpent + (ticketQuantity * TICKET_PRICE)
    }));
    
    setPurchasing(false);
    setPurchaseSuccess(true);
    
    setTimeout(() => {
      setPurchaseSuccess(false);
      setShowPurchaseModal(false);
      setTicketQuantity(1);
    }, 3000);
  };

  const totalCost = ticketQuantity * TICKET_PRICE;
  const canPurchase = totalCost <= (DAILY_LIMIT - (userStats.totalSpent % DAILY_LIMIT));

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/images/stars.png')] opacity-20 animate-pulse"></div>
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 40% 80%, rgba(119, 198, 255, 0.3) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute inset-0"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="p-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
            >
              <Trophy className="w-12 h-12 text-white" />
            </motion.div>
            <div>
              <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600">
                Take One and
              </h1>
              <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400">
                Change Your Dreams
              </h1>
            </div>
          </div>
          
          <p className="text-2xl text-white/90 max-w-4xl mx-auto mb-8 leading-relaxed">
            Transform your immigration journey with our exclusive promotional platform. 
            Purchase tickets for a chance to win valuable immigration services worth up to <span className="text-yellow-400 font-bold">$9,999</span>!
          </p>

          {/* Countdown Timer */}
          <div className="flex justify-center gap-6 mb-8">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <motion.div
                key={unit}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 min-w-[100px] border border-white/20"
              >
                <div className="text-4xl font-bold text-white mb-2">{value.toString().padStart(2, '0')}</div>
                <div className="text-sm text-gray-300 uppercase tracking-wider">{unit}</div>
              </motion.div>
            ))}
          </div>

          {/* Participation Stats */}
          <div className="flex items-center justify-center gap-8 text-white/90 mb-8">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-green-400" />
              <span className="text-lg">
                <span className="text-2xl font-bold text-green-400">{participantCount.toLocaleString()}</span> participants
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Ticket className="w-5 h-5 text-blue-400" />
              <span className="text-lg">
                <span className="text-2xl font-bold text-blue-400">{userStats.totalTickets}</span> your tickets
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <span className="text-lg">
                <span className="text-2xl font-bold text-yellow-400">${userStats.winnings}</span> winnings
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowPurchaseModal(true)}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3"
            >
              <ShoppingCart className="w-6 h-6" />
              Buy Tickets Now
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleTicketDraw}
              disabled={isSpinning || userStats.totalTickets === 0}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSpinning ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Drawing...
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  Try Your Luck
                </>
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Prize Tiers Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Prize Tiers & Rewards
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {prizeTiers.map((tier, index) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${tier.color} p-1 cursor-pointer`}
                onClick={() => {
                  setSelectedTierForDetails(tier);
                  setShowPrizeDetails(true);
                }}
              >
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-3xl">{tier.icon}</div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600 uppercase tracking-wider">{tier.tier}</div>
                      <div className="text-2xl font-bold text-gray-800">{tier.displayValue}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{tier.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{tier.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-600 mb-2">Win Probability</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full bg-gradient-to-r ${tier.color}`}
                        style={{ width: `${tier.probability}%` }}
                      />
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{tier.probability}% chance</div>
                  </div>
                  
                  <div className="text-xs text-gray-500">
                    {tier.services.slice(0, 2).join(' • ')}
                    {tier.services.length > 2 && ' • ...'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* How It Works Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                title: 'Purchase Tickets',
                description: 'Buy tickets for $25 each with secure payment processing',
                icon: <CreditCard className="w-8 h-8" />
              },
              {
                step: 2,
                title: 'Wait for Draw',
                description: 'Weekly draws every Friday at 8 PM EST with live streaming',
                icon: <Clock className="w-8 h-8" />
              },
              {
                step: 3,
                title: 'Winner Selection',
                description: 'Transparent random selection using certified algorithms',
                icon: <Target className="w-8 h-8" />
              },
              {
                step: 4,
                title: 'Claim Prize',
                description: 'Winners notified immediately and prizes delivered within 24 hours',
                icon: <Award className="w-8 h-8" />
              }
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-sm">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-300">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20">
            <Shield className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">100% Secure</h3>
            <p className="text-gray-300">
              Bank-level encryption and secure payment processing. Your data and transactions are fully protected.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20">
            <Eye className="w-16 h-16 text-blue-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">Transparent</h3>
            <p className="text-gray-300">
              Live draw streaming, public winner announcements, and open probability calculations for complete transparency.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20">
            <TrendingUp className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">Life-Changing</h3>
            <p className="text-gray-300">
              Every prize is designed to accelerate your immigration journey and transform your future.
            </p>
          </div>
        </motion.div>

        {/* Information Links */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={() => setShowHowItWorks(true)}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center gap-2"
          >
            <Info className="w-5 h-5" />
            How It Works
          </button>
          
          <button
            onClick={() => setShowTerms(true)}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center gap-2"
          >
            <FileText className="w-5 h-5" />
            Terms & Conditions
          </button>
        </div>
      </div>

      {/* Purchase Modal */}
      <AnimatePresence>
        {showPurchaseModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowPurchaseModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Purchase Tickets</h3>
                <button
                  onClick={() => setShowPurchaseModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Close modal"
                  aria-label="Close purchase modal"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {purchaseSuccess ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-center py-8"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Purchase Successful!</h4>
                  <p className="text-gray-600 mb-4">
                    You've purchased {ticketQuantity} ticket{ticketQuantity > 1 ? 's' : ''} successfully.
                  </p>
                  <p className="text-sm text-gray-500">
                    Your tickets are now active for the next draw.
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Tickets
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setTicketQuantity(Math.max(1, ticketQuantity - 1))}
                        className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-lg flex items-center justify-center transition-colors"
                        title="Decrease ticket quantity"
                        aria-label="Decrease ticket quantity"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        max={MAX_TICKETS_PER_PURCHASE}
                        value={ticketQuantity}
                        onChange={(e) => setTicketQuantity(Math.min(MAX_TICKETS_PER_PURCHASE, Math.max(1, parseInt(e.target.value) || 1)))}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-center font-bold text-lg"
                        title="Number of tickets to purchase"
                        placeholder="1"
                        aria-label="Number of tickets to purchase"
                      />
                      <button
                        onClick={() => setTicketQuantity(Math.min(MAX_TICKETS_PER_PURCHASE, ticketQuantity + 1))}
                        className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-lg flex items-center justify-center transition-colors"
                        title="Increase ticket quantity"
                        aria-label="Increase ticket quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Ticket Price:</span>
                      <span className="font-semibold">${TICKET_PRICE}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Quantity:</span>
                      <span className="font-semibold">{ticketQuantity}</span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-800">Total:</span>
                        <span className="text-2xl font-bold text-green-600">${totalCost}</span>
                      </div>
                    </div>
                  </div>

                  {!canPurchase && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                      <div className="flex items-center gap-2 text-red-600">
                        <AlertCircle className="w-5 h-5" />
                        <span className="font-medium">Daily limit exceeded</span>
                      </div>
                      <p className="text-sm text-red-600 mt-1">
                        You can purchase up to ${DAILY_LIMIT} worth of tickets per day.
                      </p>
                    </div>
                  )}

                  <button
                    onClick={handlePurchaseTickets}
                    disabled={purchasing || !canPurchase}
                    className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {purchasing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Processing...
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-6 h-6" />
                        Purchase Tickets
                      </>
                    )}
                  </button>

                  <p className="text-xs text-gray-500 text-center mt-4">
                    By purchasing tickets, you agree to our terms and conditions. 
                    All sales are final. Must be 18+ to participate.
                  </p>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prize Details Modal */}
      <AnimatePresence>
        {showPrizeDetails && selectedTierForDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowPrizeDetails(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{selectedTierForDetails.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">{selectedTierForDetails.name}</h3>
                    <p className="text-lg text-gray-600">{selectedTierForDetails.displayValue}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPrizeDetails(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Close modal"
                  aria-label="Close prize details modal"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Description</h4>
                  <p className="text-gray-600">{selectedTierForDetails.description}</p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Included Services</h4>
                  <ul className="space-y-2">
                    {selectedTierForDetails.services.map((service, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-600">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Eligibility Requirements</h4>
                  <ul className="space-y-2">
                    {selectedTierForDetails.eligibility.map((requirement, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-600">
                        <Info className="w-5 h-5 text-blue-500" />
                        {requirement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Win Probability:</span>
                    <span className="text-lg font-bold text-gray-800">{selectedTierForDetails.probability}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full bg-gradient-to-r ${selectedTierForDetails.color}`}
                      style={{ width: `${selectedTierForDetails.probability}%` }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terms & Conditions Modal */}
      <AnimatePresence>
        {showTerms && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowTerms(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Terms & Conditions</h3>
                <button
                  onClick={() => setShowTerms(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Close modal"
                  aria-label="Close terms and conditions modal"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6 text-gray-600">
                <section>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">1. Eligibility</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Participants must be 18 years or older</li>
                    <li>Valid government-issued ID required for prize claims</li>
                    <li>Employees of VANHSYA and their immediate family members are not eligible</li>
                    <li>Participation restricted to legal residents of eligible countries</li>
                  </ul>
                </section>

                <section>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">2. Ticket Purchase</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Tickets cost $25 each with no refunds or exchanges</li>
                    <li>Maximum 100 tickets per purchase, $500 daily limit, $2,000 monthly limit</li>
                    <li>All purchases must be made with valid payment methods</li>
                    <li>Tickets are non-transferable and cannot be resold</li>
                  </ul>
                </section>

                <section>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">3. Draw Process</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Draws conducted weekly every Friday at 8:00 PM EST</li>
                    <li>Random number generation certified by independent auditors</li>
                    <li>Live streaming available on our official channels</li>
                    <li>Results published within 24 hours of each draw</li>
                  </ul>
                </section>

                <section>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">4. Prize Claims</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Winners notified via email and phone within 24 hours</li>
                    <li>Prizes must be claimed within 30 days of notification</li>
                    <li>Identity verification required before prize distribution</li>
                    <li>Service prizes valid for 12 months from award date</li>
                  </ul>
                </section>

                <section>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">5. Privacy & Data</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Personal information collected only for promotional purposes</li>
                    <li>Data protected according to our Privacy Policy</li>
                    <li>Winner information may be used for marketing purposes</li>
                    <li>Participants may opt-out of marketing communications</li>
                  </ul>
                </section>

                <section>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">6. Limitations</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>VANHSYA reserves the right to modify or cancel the promotion</li>
                    <li>Technical issues may result in draw postponement</li>
                    <li>Disputes resolved through binding arbitration</li>
                    <li>Promotion void where prohibited by law</li>
                  </ul>
                </section>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
                  <div className="flex items-center gap-2 text-yellow-800">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-medium">Important Notice</span>
                  </div>
                  <p className="text-sm text-yellow-700 mt-2">
                    This is a promotional campaign and not a gambling activity. 
                    All prizes are immigration services provided by VANHSYA. 
                    Please participate responsibly.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result Modal */}
      <AnimatePresence>
        {showResult && selectedPrize && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: "spring", duration: 0.8 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl mb-4"
              >
                {selectedPrize.icon}
              </motion.div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Congratulations!</h3>
              <h4 className="text-xl font-semibold text-purple-600 mb-2">{selectedPrize.name}</h4>
              <p className="text-gray-600 mb-4">{selectedPrize.description}</p>
              
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-lg p-4 mb-6">
                <div className="text-3xl font-bold">{selectedPrize.displayValue}</div>
                <div className="text-sm opacity-90">Prize Value</div>
              </div>
              
              <button
                onClick={() => {
                  setShowResult(false);
                  setSelectedPrize(null);
                }}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                Claim Your Prize
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}