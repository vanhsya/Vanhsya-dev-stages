import React from 'react';
import { motion } from 'framer-motion';

interface InvestorPortalProps {
  className?: string;
}

export default function InvestorPortal({ className = '' }: InvestorPortalProps) {
  return (
    <section className={`py-20 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 ${className}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Investor Portal
          </h2>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            Discover investment opportunities and track your immigration investment portfolio
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">📈</span>
                </div>
                <h3 className="text-xl font-semibold text-white">Investment Tracking</h3>
              </div>
              <p className="text-emerald-100">
                Monitor your immigration-related investments with real-time portfolio tracking and performance analytics.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-semibold text-white">Opportunity Matching</h3>
              </div>
              <p className="text-emerald-100">
                AI-powered matching system connects you with investment opportunities that align with your immigration goals.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🔒</span>
                </div>
                <h3 className="text-xl font-semibold text-white">Secure Transactions</h3>
              </div>
              <p className="text-emerald-100">
                Bank-grade security ensures your investment transactions are protected and compliant with regulations.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
          >
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">💰</div>
              <h3 className="text-2xl font-bold text-white mb-2">Portfolio Overview</h3>
              <p className="text-emerald-200">Your immigration investment dashboard</p>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center py-3 border-b border-white/20">
                <span className="text-emerald-100">Total Portfolio Value</span>
                <span className="text-white font-semibold">$2,450,000</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/20">
                <span className="text-emerald-100">Active Investments</span>
                <span className="text-white font-semibold">12</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/20">
                <span className="text-emerald-100">Monthly Returns</span>
                <span className="text-green-400 font-semibold">+8.5%</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-emerald-100">Risk Level</span>
                <span className="text-yellow-400 font-semibold">Moderate</span>
              </div>
            </div>

            <button className="w-full mt-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold py-3 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300">
              Access Investor Portal
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}