'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Ticket, 
  Trophy, 
  Star, 
  Gift, 
  Clock, 
  Users, 
  DollarSign, 
  Zap, 
  Crown, 
  Sparkles,
  ShoppingCart,
  CreditCard,
  Timer,
  Award,
  Target,
  TrendingUp
} from 'lucide-react';
import { useCurrency } from './EnhancedCurrencySelector';

interface LotteryTicket {
  id: string;
  number: string;
  purchaseDate: Date;
  drawDate: Date;
  status: 'active' | 'drawn' | 'won' | 'expired';
  prize?: number;
}

interface LotteryDraw {
  id: string;
  name: string;
  firstPrize: number;
  secondPrize: number;
  thirdPrize: number;
  ticketPrice: number;
  totalTickets: number;
  soldTickets: number;
  drawDate: Date;
  status: 'upcoming' | 'active' | 'completed';
  category: 'visa' | 'immigration' | 'premium' | 'mega';
  description: string;
  image: string;
}

const lotteryDraws: LotteryDraw[] = [
  {
    id: 'visa-mega-2024',
    name: 'Visa Success Mega Draw',
    firstPrize: 50000,
    secondPrize: 25000,
    thirdPrize: 10000,
    ticketPrice: 25,
    totalTickets: 10000,
    soldTickets: 7834,
    drawDate: new Date('2024-02-15T20:00:00'),
    status: 'active',
    category: 'mega',
    description: 'Win big while securing your visa journey!',
    image: '/images/lottery/visa-mega.jpg'
  },
  {
    id: 'immigration-premium-2024',
    name: 'Immigration Premium Draw',
    firstPrize: 25000,
    secondPrize: 12500,
    thirdPrize: 5000,
    ticketPrice: 15,
    totalTickets: 5000,
    soldTickets: 3421,
    drawDate: new Date('2024-02-10T19:00:00'),
    status: 'active',
    category: 'premium',
    description: 'Premium rewards for premium services',
    image: '/images/lottery/immigration-premium.jpg'
  },
  {
    id: 'weekly-visa-draw',
    name: 'Weekly Visa Draw',
    firstPrize: 5000,
    secondPrize: 2500,
    thirdPrize: 1000,
    ticketPrice: 5,
    totalTickets: 2000,
    soldTickets: 1567,
    drawDate: new Date('2024-02-08T18:00:00'),
    status: 'active',
    category: 'visa',
    description: 'Weekly chances to win while you wait',
    image: '/images/lottery/weekly-visa.jpg'
  }
];

interface UserLimits {
  dailyLimit: number;
  weeklyLimit: number;
  monthlyLimit: number;
  dailySpent: number;
  weeklySpent: number;
  monthlySpent: number;
  totalTickets: number;
}

export default function LotteryPurchase() {
  const { formatPrice } = useCurrency();
  const [selectedDraw, setSelectedDraw] = useState<LotteryDraw>(lotteryDraws[0]);
  const [ticketQuantity, setTicketQuantity] = useState(1);
  const [userTickets, setUserTickets] = useState<LotteryTicket[]>([]);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [isProcessing, setPurchasing] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  
  // User spending limits
  const [userLimits, setUserLimits] = useState<UserLimits>({
    dailyLimit: 100,
    weeklyLimit: 500,
    monthlyLimit: 2000,
    dailySpent: 45,
    weeklySpent: 180,
    monthlySpent: 720,
    totalTickets: 23
  });

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Calculate time remaining for draw
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const drawTime = selectedDraw.drawDate.getTime();
      const difference = drawTime - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [selectedDraw]);

  const totalCost = selectedDraw.ticketPrice * ticketQuantity;
  const canPurchase = userLimits.dailySpent + totalCost <= userLimits.dailyLimit &&
                     userLimits.weeklySpent + totalCost <= userLimits.weeklyLimit &&
                     userLimits.monthlySpent + totalCost <= userLimits.monthlyLimit;

  const handlePurchase = async () => {
    if (!canPurchase) return;
    
    setPurchasing(true);
    
    // Simulate purchase process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate ticket numbers
    const newTickets: LotteryTicket[] = [];
    for (let i = 0; i < ticketQuantity; i++) {
      const ticketNumber = Math.random().toString().substr(2, 8);
      newTickets.push({
        id: `ticket-${Date.now()}-${i}`,
        number: ticketNumber,
        purchaseDate: new Date(),
        drawDate: selectedDraw.drawDate,
        status: 'active'
      });
    }
    
    setUserTickets([...userTickets, ...newTickets]);
    setUserLimits(prev => ({
      ...prev,
      dailySpent: prev.dailySpent + totalCost,
      weeklySpent: prev.weeklySpent + totalCost,
      monthlySpent: prev.monthlySpent + totalCost,
      totalTickets: prev.totalTickets + ticketQuantity
    }));
    
    setPurchasing(false);
    setPurchaseSuccess(true);
    
    setTimeout(() => {
      setPurchaseSuccess(false);
      setShowPurchaseModal(false);
      setTicketQuantity(1);
    }, 3000);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'mega': return <Crown className="w-6 h-6" />;
      case 'premium': return <Star className="w-6 h-6" />;
      case 'visa': return <Ticket className="w-6 h-6" />;
      default: return <Gift className="w-6 h-6" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'mega': return 'from-yellow-400 to-orange-500';
      case 'premium': return 'from-purple-500 to-pink-500';
      case 'visa': return 'from-blue-500 to-cyan-500';
      default: return 'from-green-500 to-emerald-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="p-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white">VANHSYA Lottery</h1>
          </motion.div>
          <p className="text-xl text-white/80 mb-6">
            Win big while securing your immigration dreams!
          </p>
          
          {/* User Stats */}
          <div className="flex items-center justify-center gap-8 text-white/90">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{userLimits.totalTickets}</div>
              <div className="text-sm">Total Tickets</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{formatPrice(userLimits.monthlyLimit - userLimits.monthlySpent)}</div>
              <div className="text-sm">Monthly Budget Left</div>
            </div>
          </div>
        </div>

        {/* Active Draws */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {lotteryDraws.map((draw) => (
            <motion.div
              key={draw.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${getCategoryColor(draw.category)} p-1`}
            >
              <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 bg-gradient-to-r ${getCategoryColor(draw.category)} rounded-lg text-white`}>
                    {getCategoryIcon(draw.category)}
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">First Prize</div>
                    <div className="text-2xl font-bold text-gray-800">{formatPrice(draw.firstPrize)}</div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2">{draw.name}</h3>
                <p className="text-gray-600 mb-4">{draw.description}</p>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Tickets Sold</span>
                    <span>{draw.soldTickets.toLocaleString()} / {draw.totalTickets.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full bg-gradient-to-r ${getCategoryColor(draw.category)}`}
                      style={{ width: `${(draw.soldTickets / draw.totalTickets) * 100}%` }}
                    />
                  </div>
                </div>
                
                {/* Ticket Price */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600">Ticket Price</span>
                  <span className="text-xl font-bold text-gray-800">{formatPrice(draw.ticketPrice)}</span>
                </div>
                
                <button
                  onClick={() => {
                    setSelectedDraw(draw);
                    setShowPurchaseModal(true);
                  }}
                  className={`w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r ${getCategoryColor(draw.category)} hover:shadow-lg transition-all duration-300`}
                >
                  Buy Tickets
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* My Tickets */}
        {userTickets.length > 0 && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <Ticket className="w-6 h-6" />
                My Tickets ({userTickets.length})
              </h2>
              <button
                onClick={() => setShowTicketModal(true)}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors"
              >
                View All
              </button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {userTickets.slice(0, 6).map((ticket) => (
                <div key={ticket.id} className="bg-white/20 rounded-lg p-3 text-center">
                  <div className="text-xs text-white/70 mb-1">Ticket</div>
                  <div className="font-mono text-white font-bold">{ticket.number}</div>
                  <div className={`text-xs mt-1 px-2 py-1 rounded-full ${
                    ticket.status === 'active' ? 'bg-green-500/20 text-green-300' :
                    ticket.status === 'won' ? 'bg-yellow-500/20 text-yellow-300' :
                    'bg-gray-500/20 text-gray-300'
                  }`}>
                    {ticket.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Purchase Limits */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5" />
            Purchase Limits
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex justify-between text-white/80 mb-2">
                <span>Daily Limit</span>
                <span>{formatPrice(userLimits.dailySpent)} / {formatPrice(userLimits.dailyLimit)}</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-gradient-to-r from-blue-400 to-blue-600"
                  style={{ width: `${(userLimits.dailySpent / userLimits.dailyLimit) * 100}%` }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-white/80 mb-2">
                <span>Weekly Limit</span>
                <span>{formatPrice(userLimits.weeklySpent)} / {formatPrice(userLimits.weeklyLimit)}</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-gradient-to-r from-purple-400 to-purple-600"
                  style={{ width: `${(userLimits.weeklySpent / userLimits.weeklyLimit) * 100}%` }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-white/80 mb-2">
                <span>Monthly Limit</span>
                <span>{formatPrice(userLimits.monthlySpent)} / {formatPrice(userLimits.monthlyLimit)}</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-gradient-to-r from-green-400 to-green-600"
                  style={{ width: `${(userLimits.monthlySpent / userLimits.monthlyLimit) * 100}%` }}
                />
              </div>
            </div>
          </div>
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
              className="bg-white rounded-2xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {purchaseSuccess ? (
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Purchase Successful!</h3>
                  <p className="text-gray-600 mb-4">
                    You've purchased {ticketQuantity} ticket{ticketQuantity > 1 ? 's' : ''} for {selectedDraw.name}
                  </p>
                  <div className="text-sm text-gray-500">
                    Draw Date: {selectedDraw.drawDate.toLocaleDateString()}
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 bg-gradient-to-r ${getCategoryColor(selectedDraw.category)} rounded-lg text-white`}>
                      {getCategoryIcon(selectedDraw.category)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{selectedDraw.name}</h3>
                      <p className="text-gray-600">First Prize: {formatPrice(selectedDraw.firstPrize)}</p>
                    </div>
                  </div>

                  {/* Countdown */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-6">
                    <div className="text-center">
                      <div className="text-sm text-gray-600 mb-2">Draw in:</div>
                      <div className="flex justify-center gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-800">{timeLeft.days}</div>
                          <div className="text-xs text-gray-600">Days</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-800">{timeLeft.hours}</div>
                          <div className="text-xs text-gray-600">Hours</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-800">{timeLeft.minutes}</div>
                          <div className="text-xs text-gray-600">Min</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-800">{timeLeft.seconds}</div>
                          <div className="text-xs text-gray-600">Sec</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Selector */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Tickets
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setTicketQuantity(Math.max(1, ticketQuantity - 1))}
                        className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center"
                      >
                        -
                      </button>
                      <div className="flex-1 text-center">
                        <input
                          type="number"
                          min="1"
                          max="10"
                          value={ticketQuantity}
                          onChange={(e) => setTicketQuantity(Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))}
                          className="w-full text-center text-xl font-bold py-2 border border-gray-300 rounded-lg"
                          aria-label="Number of tickets to purchase"
                          title="Enter number of tickets (1-10)"
                        />
                      </div>
                      <button
                        onClick={() => setTicketQuantity(Math.min(10, ticketQuantity + 1))}
                        className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Total Cost */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total Cost:</span>
                      <span className="text-2xl font-bold text-gray-800">{formatPrice(totalCost)}</span>
                    </div>
                  </div>

                  {/* Purchase Limits Warning */}
                  {!canPurchase && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                      <div className="text-red-800 text-sm">
                        ⚠️ This purchase would exceed your spending limits.
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowPurchaseModal(false)}
                      className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handlePurchase}
                      disabled={!canPurchase || isProcessing}
                      className={`flex-1 py-3 rounded-xl font-semibold text-white transition-all ${
                        canPurchase && !isProcessing
                          ? `bg-gradient-to-r ${getCategoryColor(selectedDraw.category)} hover:shadow-lg`
                          : 'bg-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {isProcessing ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </div>
                      ) : (
                        `Buy ${ticketQuantity} Ticket${ticketQuantity > 1 ? 's' : ''}`
                      )}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tickets Modal */}
      <AnimatePresence>
        {showTicketModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowTicketModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-800">My Tickets</h3>
                <button
                  onClick={() => setShowTicketModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {userTickets.map((ticket) => (
                  <div key={ticket.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="text-center">
                      <div className="text-sm text-gray-600 mb-1">Ticket #</div>
                      <div className="font-mono text-lg font-bold text-gray-800">{ticket.number}</div>
                      <div className="text-xs text-gray-500 mt-2">
                        Draw: {ticket.drawDate.toLocaleDateString()}
                      </div>
                      <div className={`text-xs mt-2 px-2 py-1 rounded-full ${
                        ticket.status === 'active' ? 'bg-green-100 text-green-800' :
                        ticket.status === 'won' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {ticket.status.toUpperCase()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}