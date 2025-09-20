'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Shield, 
  Heart, 
  Users, 
  Video, 
  Phone, 
  Calendar,
  Crown,
  Star,
  Gem,
  Award,
  Globe,
  CheckCircle
} from 'lucide-react';

interface InvestmentTier {
  id: string;
  name: string;
  minAmount: string;
  returns: string;
  features: string[];
  icon: React.ReactNode;
  color: string;
  popular?: boolean;
}

interface MembershipTier {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  icon: React.ReactNode;
  color: string;
  popular?: boolean;
}

const investmentTiers: InvestmentTier[] = [
  {
    id: 'starter',
    name: 'Starter Investment',
    minAmount: '$10,000',
    returns: '8-12% annually',
    features: [
      'Quarterly reports',
      'Basic portfolio access',
      'Email support',
      'Standard processing'
    ],
    icon: <TrendingUp className="w-8 h-8" />,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'growth',
    name: 'Growth Portfolio',
    minAmount: '$50,000',
    returns: '12-18% annually',
    features: [
      'Monthly reports',
      'Advanced analytics',
      'Priority support',
      'Dedicated advisor',
      'Tax optimization'
    ],
    icon: <Globe className="w-8 h-8" />,
    color: 'from-green-500 to-green-600',
    popular: true
  },
  {
    id: 'premium',
    name: 'Premium Fund',
    minAmount: '$250,000',
    returns: '18-25% annually',
    features: [
      'Weekly reports',
      'Real-time dashboard',
      '24/7 concierge support',
      'Personal wealth manager',
      'Exclusive opportunities',
      'Private events access'
    ],
    icon: <Crown className="w-8 h-8" />,
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'elite',
    name: 'Elite Partnership',
    minAmount: '$1,000,000+',
    returns: '25-35% annually',
    features: [
      'Daily insights',
      'Custom strategies',
      'Direct CEO access',
      'Board representation',
      'Co-investment rights',
      'Global network access',
      'Family office services'
    ],
    icon: <Gem className="w-8 h-8" />,
    color: 'from-gold-500 to-yellow-600'
  }
];

const membershipTiers: MembershipTier[] = [
  {
    id: 'standard',
    name: 'Standard',
    price: '$99',
    period: '/month',
    features: [
      'Basic consultation access',
      'Document review',
      'Email support',
      'Monthly webinars'
    ],
    icon: <Users className="w-6 h-6" />,
    color: 'from-gray-500 to-gray-600'
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$299',
    period: '/month',
    features: [
      'Priority consultation',
      'Video calls included',
      'Fast-track processing',
      'Weekly check-ins',
      'Document preparation'
    ],
    icon: <Star className="w-6 h-6" />,
    color: 'from-blue-500 to-blue-600',
    popular: true
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$599',
    period: '/month',
    features: [
      'Unlimited consultations',
      'Dedicated advisor',
      'Same-day responses',
      'Office visit access',
      'Legal representation',
      'Success guarantee'
    ],
    icon: <Award className="w-6 h-6" />,
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'vip',
    name: 'VIP',
    price: '$1,299',
    period: '/month',
    features: [
      'White-glove service',
      'Personal concierge',
      'Instant access',
      'Home/office visits',
      'Government liaison',
      'Lifetime support',
      'Family coverage'
    ],
    icon: <Crown className="w-6 h-6" />,
    color: 'from-gold-500 to-yellow-600'
  }
];

export default function InvestorPortal() {
  const [activeTab, setActiveTab] = useState<'investments' | 'charity' | 'referrals' | 'membership' | 'consultation'>('investments');

  const tabs = [
    { id: 'investments', label: 'Large Investments', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'charity', label: 'Charity Programs', icon: <Heart className="w-5 h-5" /> },
    { id: 'referrals', label: 'Referral Rewards', icon: <Users className="w-5 h-5" /> },
    { id: 'membership', label: 'Membership Tiers', icon: <Crown className="w-5 h-5" /> },
    { id: 'consultation', label: 'Free Consultation', icon: <Video className="w-5 h-5" /> }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-6 py-3 rounded-full text-sm font-medium mb-6">
            <Shield className="w-5 h-5" />
            Investor Portal
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Exclusive Investment
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {' '}Opportunities
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our elite network of investors and partners in revolutionizing the global immigration industry
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'investments' | 'charity' | 'referrals' | 'membership' | 'consultation')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Content Sections */}
        <div className="min-h-[600px]">
          {/* Large Investments */}
          {activeTab === 'investments' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {investmentTiers.map((tier, index) => (
                <motion.div
                  key={tier.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${
                    tier.popular ? 'border-blue-500' : 'border-gray-100'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${tier.color} text-white mb-4 w-fit`}>
                    {tier.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{tier.minAmount}</div>
                  <div className="text-green-600 font-semibold mb-4">{tier.returns}</div>
                  
                  <ul className="space-y-2 mb-6">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    tier.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}>
                    Learn More
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Charity Programs */}
          {activeTab === 'charity' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="p-4 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 text-white mb-6 w-fit">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Immigration Relief Fund</h3>
                <p className="text-gray-600 mb-6">
                  Support families in crisis with emergency immigration assistance, legal aid, and humanitarian relief.
                </p>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Families Helped</span>
                    <span className="font-semibold">2,847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Raised</span>
                    <span className="font-semibold">$1.2M</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-pink-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                  </div>
                </div>
                <button className="w-full bg-pink-600 text-white py-3 rounded-xl font-semibold hover:bg-pink-700 transition-colors duration-300">
                  Donate Now
                </button>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="p-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white mb-6 w-fit">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Education Trust</h3>
                <p className="text-gray-600 mb-6">
                  Provide scholarships and educational opportunities for immigrant children and young adults.
                </p>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Scholarships Awarded</span>
                    <span className="font-semibold">1,234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Impact</span>
                    <span className="font-semibold">$850K</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                  </div>
                </div>
                <button className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors duration-300">
                  Support Education
                </button>
              </div>
            </motion.div>
          )}

          {/* Membership Tiers */}
          {activeTab === 'membership' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {membershipTiers.map((tier, index) => (
                <motion.div
                  key={tier.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${
                    tier.popular ? 'border-blue-500' : 'border-gray-100'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${tier.color} text-white mb-4 w-fit`}>
                    {tier.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <div className="flex items-baseline mb-4">
                    <span className="text-3xl font-bold text-gray-900">{tier.price}</span>
                    <span className="text-gray-500 ml-1">{tier.period}</span>
                  </div>
                  
                  <ul className="space-y-2 mb-6">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    tier.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}>
                    Choose Plan
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Free Consultation */}
          {activeTab === 'consultation' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white mb-6 w-fit mx-auto">
                  <Video className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Video Conference</h3>
                <p className="text-gray-600 mb-6">
                  Face-to-face consultation with our immigration experts via secure video call.
                </p>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    60-minute session
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Screen sharing
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Recording provided
                  </li>
                </ul>
                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-300">
                  Book Video Call
                </button>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="p-4 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white mb-6 w-fit mx-auto">
                  <Phone className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Phone Consultation</h3>
                <p className="text-gray-600 mb-6">
                  Direct phone consultation with certified immigration advisors.
                </p>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    45-minute session
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Immediate availability
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Follow-up notes
                  </li>
                </ul>
                <button className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors duration-300">
                  Schedule Call
                </button>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 text-white mb-6 w-fit mx-auto">
                  <Calendar className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Office Visit</h3>
                <p className="text-gray-600 mb-6">
                  In-person consultation at our premium office locations worldwide.
                </p>
                <ul className="text-left space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    90-minute session
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Document review
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Refreshments included
                  </li>
                </ul>
                <button className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors duration-300">
                  Book Office Visit
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}