'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Shield, 
  Zap, 
  CheckCircle, 
  Lock, 
  TrendingUp, 
  Globe,
  Award,
  PiggyBank
} from 'lucide-react';

export default function QuantumWalletPage() {
  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Quantum Security",
      description: "Military-grade quantum encryption protects every transaction with unhackable security protocols.",
      color: "from-blue-500 to-cyan-400"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Instant Transactions",
      description: "Lightning-fast quantum processing enables instant payments and real-time balance updates.",
      color: "from-yellow-500 to-orange-400"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Milestone-Based Payments",
      description: "Pay only when specific immigration milestones are achieved - guaranteed success-based billing.",
      color: "from-green-500 to-emerald-400"
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Smart Contract Protection",
      description: "Blockchain-powered smart contracts ensure complete transparency and automatic refunds.",
      color: "from-purple-500 to-violet-400"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Dynamic Pricing",
      description: "AI-powered pricing that adjusts based on your success probability and case complexity.",
      color: "from-pink-500 to-rose-400"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Multi-Currency Support",
      description: "Accept payments in 150+ currencies with real-time quantum exchange rate optimization.",
      color: "from-indigo-500 to-blue-400"
    }
  ];

  const paymentTiers = [
    {
      name: "Quantum Starter",
      price: "$299",
      description: "Perfect for basic immigration applications",
      features: [
        "Initial consultation & assessment",
        "Basic document review",
        "Standard processing timeline",
        "Email support",
        "Money-back guarantee"
      ],
      color: "from-blue-500 to-cyan-400",
      popular: false
    },
    {
      name: "Quantum Pro",
      price: "$799",
      description: "Advanced AI-powered immigration assistance",
      features: [
        "Complete application management",
        "AI document optimization",
        "Priority processing",
        "24/7 expert support",
        "Success guarantee",
        "Quantum wallet protection"
      ],
      color: "from-purple-500 to-pink-400",
      popular: true
    },
    {
      name: "Quantum Elite",
      price: "$1,499",
      description: "Premium end-to-end immigration solution",
      features: [
        "Personal immigration advisor",
        "Quantum AI optimization",
        "Express processing",
        "VIP support line",
        "100% success guarantee",
        "Lifetime quantum protection",
        "Post-immigration support"
      ],
      color: "from-yellow-500 to-orange-400",
      popular: false
    }
  ];

  const securityFeatures = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Quantum Encryption",
      description: "Unhackable quantum-grade security"
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Smart Contracts",
      description: "Blockchain-powered transparency"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Success Guarantee",
      description: "Pay only for successful outcomes"
    },
    {
      icon: <PiggyBank className="w-6 h-6" />,
      title: "Automatic Refunds",
      description: "Instant refunds for failed cases"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
            <Zap className="w-4 h-4" />
            Revolutionary Payment System
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Quantum 
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Wallet</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            The world's first quantum-powered payment ecosystem for immigration services. 
            Revolutionary milestone-based payments with absolute security and guaranteed success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              Activate Quantum Wallet
            </button>
            <button className="border-2 border-purple-200 text-purple-700 px-8 py-4 rounded-xl font-semibold hover:bg-purple-50 transition-colors">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">$2.5M+</div>
            <div className="text-gray-600">Protected Payments</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">99.9%</div>
            <div className="text-gray-600">Security Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">50,000+</div>
            <div className="text-gray-600">Successful Transactions</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">150+</div>
            <div className="text-gray-600">Supported Currencies</div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6 text-white`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Payment Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quantum Payment Tiers</h2>
            <p className="text-xl text-gray-600">Choose the perfect plan for your immigration journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {paymentTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className={`bg-white rounded-2xl shadow-lg p-8 relative ${
                  tier.popular ? 'ring-4 ring-purple-200 transform scale-105' : ''
                } hover:shadow-xl transition-all duration-300`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className={`w-16 h-16 bg-gradient-to-r ${tier.color} rounded-xl flex items-center justify-center mb-6 text-white`}>
                  <CreditCard className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                <div className="text-3xl font-bold mb-2">
                  <span className={`bg-gradient-to-r ${tier.color} bg-clip-text text-transparent`}>
                    {tier.price}
                  </span>
                </div>
                <p className="text-gray-600 mb-6">{tier.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full bg-gradient-to-r ${tier.color} text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105`}>
                  Choose {tier.name}
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Security Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quantum Security Features</h2>
            <p className="text-xl text-gray-600">Military-grade protection for your financial data</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {securityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl text-white p-8 mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How Quantum Wallet Works</h2>
            <p className="text-xl opacity-90">Revolutionary milestone-based payment system</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Initial Deposit</h3>
              <p className="text-sm opacity-80">Secure your quantum wallet with minimal upfront payment</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Milestone Tracking</h3>
              <p className="text-sm opacity-80">AI monitors your case progress and milestone achievements</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Success-Based Billing</h3>
              <p className="text-sm opacity-80">Pay only when specific milestones are successfully achieved</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">4</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Guaranteed Refund</h3>
              <p className="text-sm opacity-80">Automatic refund if any milestone fails to be achieved</p>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center"
        >
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Experience Quantum Wallet?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of successful immigrants who trust our revolutionary payment system
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                Activate Your Quantum Wallet
              </button>
              <button className="border-2 border-purple-200 text-purple-700 px-10 py-4 rounded-xl font-semibold hover:bg-purple-50 transition-colors">
                Schedule Consultation
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
