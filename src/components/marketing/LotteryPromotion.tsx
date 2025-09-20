'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, Star, Gift, Trophy, Heart, Zap } from 'lucide-react';

interface LotteryTicket {
  id: string;
  number: string;
  prize: string;
  value: string;
  color: string;
}

const lotteryPrizes: LotteryTicket[] = [
  {
    id: '1',
    number: 'VH-001',
    prize: 'Free Visa Consultation',
    value: '$500',
    color: 'from-gold-400 to-yellow-500'
  },
  {
    id: '2',
    number: 'VH-002',
    prize: 'Document Translation Package',
    value: '$300',
    color: 'from-blue-400 to-blue-600'
  },
  {
    id: '3',
    number: 'VH-003',
    prize: 'Premium Service Upgrade',
    value: '$1,000',
    color: 'from-purple-400 to-purple-600'
  },
  {
    id: '4',
    number: 'VH-004',
    prize: 'Immigration Success Package',
    value: '$2,500',
    color: 'from-green-400 to-green-600'
  },
  {
    id: '5',
    number: 'VH-005',
    prize: 'VIP Fast-Track Service',
    value: '$5,000',
    color: 'from-red-400 to-red-600'
  }
];

export default function LotteryPromotion() {
  const [selectedTicket, setSelectedTicket] = useState<LotteryTicket | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [participantCount, setParticipantCount] = useState(12847);
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 12,
    minutes: 34,
    seconds: 56
  });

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
    
    // Simulate lottery draw
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const randomTicket = lotteryPrizes[Math.floor(Math.random() * lotteryPrizes.length)];
    setSelectedTicket(randomTicket);
    setIsSpinning(false);
    setShowResult(true);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400/20 rounded-full animate-pulse" />
        <div className="absolute top-32 right-20 w-16 h-16 bg-pink-400/20 rounded-full animate-bounce" />
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-green-400/20 rounded-full animate-ping" />
        <div className="absolute bottom-32 right-1/3 w-24 h-24 bg-blue-400/20 rounded-full animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-yellow-300 px-6 py-3 rounded-full text-sm font-medium mb-6">
            <Ticket className="w-5 h-5" />
            Limited Time Offer
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Take One and
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400">
              {' '}Change Your Dreams
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Win incredible immigration services and make your dream of living abroad a reality. 
            Every ticket is a chance to transform your future!
          </p>

          {/* Countdown Timer */}
          <div className="flex justify-center gap-4 mb-8">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[80px]">
                <div className="text-3xl font-bold text-white">{value.toString().padStart(2, '0')}</div>
                <div className="text-sm text-gray-300 capitalize">{unit}</div>
              </div>
            ))}
          </div>

          <div className="text-yellow-400 font-medium">
            🔥 {participantCount.toLocaleString()} people have already participated!
          </div>
        </motion.div>

        {/* Lottery Wheel */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
          {/* Ticket Display */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {lotteryPrizes.slice(0, 4).map((ticket, index) => (
                  <motion.div
                    key={ticket.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-gradient-to-r ${ticket.color} p-6 rounded-2xl text-white shadow-2xl transform hover:scale-105 transition-all duration-300`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <Ticket className="w-8 h-8" />
                      <span className="text-sm font-mono bg-white/20 px-3 py-1 rounded-full">
                        {ticket.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{ticket.prize}</h3>
                    <div className="text-2xl font-bold">{ticket.value}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Draw Button & Result */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 text-center"
          >
            <div className="relative">
              {/* Spinning Animation */}
              <AnimatePresence>
                {isSpinning && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 360 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 3, ease: "easeInOut" }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-32 h-32 border-8 border-yellow-400 border-t-transparent rounded-full animate-spin" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Draw Button */}
              {!isSpinning && !showResult && (
                <motion.button
                  onClick={handleTicketDraw}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-48 h-48 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full flex flex-col items-center justify-center text-white font-bold text-xl shadow-2xl hover:shadow-yellow-400/25 transition-all duration-300"
                >
                  <Gift className="w-12 h-12 mb-2" />
                  Draw Your
                  <br />
                  Lucky Ticket!
                </motion.button>
              )}

              {/* Result Display */}
              <AnimatePresence>
                {showResult && selectedTicket && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: -50 }}
                    className="bg-white rounded-3xl p-8 shadow-2xl"
                  >
                    <div className="text-center">
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 0.5, repeat: 3 }}
                      >
                        <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                      </motion.div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        Congratulations! 🎉
                      </h3>
                      <div className={`bg-gradient-to-r ${selectedTicket.color} text-white p-4 rounded-xl mb-4`}>
                        <div className="text-lg font-bold">{selectedTicket.prize}</div>
                        <div className="text-2xl font-bold">{selectedTicket.value}</div>
                      </div>
                      <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-300">
                        Claim Your Prize
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Instant Win</h3>
            <p className="text-gray-300">
              No waiting periods - claim your prize immediately after drawing
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <Heart className="w-12 h-12 text-pink-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Life-Changing</h3>
            <p className="text-gray-300">
              Every prize is designed to accelerate your immigration journey
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <Zap className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Limited Time</h3>
            <p className="text-gray-300">
              This exclusive promotion won't last forever - act now!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}