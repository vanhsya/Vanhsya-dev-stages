'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  SparklesIcon, 
  TrophyIcon, 
  GiftIcon,
  StarIcon,
  PlayIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';

export default function CasinoEntertainment() {
  const [activeGame, setActiveGame] = useState(0);

  const games = [
    {
      name: "Slot Machines",
      description: "Experience the thrill of our premium slot machines with exciting themes and massive jackpots.",
      icon: SparklesIcon,
      color: "from-yellow-500 to-orange-500"
    },
    {
      name: "Poker Tables",
      description: "Join our professional poker tournaments and test your skills against the best players.",
      icon: TrophyIcon,
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "Blackjack",
      description: "Classic blackjack with professional dealers and exciting side bets for maximum entertainment.",
      icon: StarIcon,
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Roulette",
      description: "Spin the wheel of fortune and experience the excitement of European and American roulette.",
      icon: PlayIcon,
      color: "from-red-500 to-pink-500"
    }
  ];

  const promotions = [
    {
      title: "Welcome Bonus",
      description: "Get 100% match bonus up to $1,000 on your first deposit",
      amount: "$1,000",
      icon: GiftIcon
    },
    {
      title: "Daily Rewards",
      description: "Earn points every day and redeem for exclusive prizes",
      amount: "500 Points",
      icon: StarIcon
    },
    {
      title: "VIP Program",
      description: "Exclusive benefits for our most valued players",
      amount: "Premium",
      icon: TrophyIcon
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-neutral-950 via-purple-950/30 to-neutral-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Premium <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">Casino</span> Entertainment
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Experience the ultimate gaming destination with world-class entertainment, exclusive rewards, and unforgettable moments.
            </p>
          </motion.div>

          {/* Games Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold text-white mb-8">Featured Games</h3>
              {games.map((game, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    activeGame === index 
                      ? 'bg-gradient-to-r from-purple-600/30 to-blue-600/30 border-2 border-purple-500/50' 
                      : 'bg-white/10 border border-white/20 hover:bg-white/20'
                  }`}
                  onClick={() => setActiveGame(index)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${game.color} rounded-lg flex items-center justify-center`}>
                      <game.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-white mb-2">{game.name}</h4>
                      <p className="text-white/80">{game.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-sm rounded-3xl p-8 border border-purple-500/30 h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    {React.createElement(games[activeGame].icon, { className: "w-16 h-16 text-white" })}
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-4">{games[activeGame].name}</h4>
                  <p className="text-white/80 mb-6">{games[activeGame].description}</p>
                  <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105">
                    Play Now
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Promotions Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-3xl font-bold text-white text-center mb-12">Exclusive Promotions</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {promotions.map((promo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-purple-500/50 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <promo.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">{promo.title}</h4>
                      <p className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                        {promo.amount}
                      </p>
                    </div>
                  </div>
                  <p className="text-white/80">{promo.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm rounded-3xl p-12 border border-purple-500/30"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <CurrencyDollarIcon className="w-8 h-8 text-yellow-400" />
              <h3 className="text-3xl font-bold text-white">Ready to Win Big?</h3>
              <CurrencyDollarIcon className="w-8 h-8 text-yellow-400" />
            </div>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of players who have already discovered the thrill of our premium casino experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105">
                Start Playing Now
              </button>
              <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 border border-white/30">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}