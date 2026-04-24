import React from 'react';
import { motion } from 'framer-motion';

interface CasinoEntertainmentProps {
  className?: string;
}

export default function CasinoEntertainment({ className = '' }: CasinoEntertainmentProps) {
  const features = [
    {
      title: 'Responsible Entertainment',
      description: 'Curated entertainment partnerships with strict responsible-use policies',
      icon: '🎰',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Exclusive Rewards',
      description: 'Members-only benefits and loyalty rewards for community events',
      icon: '🎁',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      title: 'Community Events',
      description: 'Safe, inclusive, and compliance-first social gatherings',
      icon: '🎉',
      color: 'from-teal-500 to-emerald-500'
    }
  ];

  return (
    <section className={`py-20 bg-gradient-to-br from-purple-950 via-neutral-950 to-indigo-950 ${className}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Casino Entertainment</h2>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">Partner experiences designed with compliance, safety, and community values</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 h-full">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-purple-100">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <button className="bg-white text-purple-700 font-bold px-8 py-3 rounded-full text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
            View Partner Programs
          </button>
        </motion.div>
      </div>
    </section>
  );
}

