'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaPlane, FaShieldAlt, FaUsers, FaHome, FaGlobe, FaRocket } from 'react-icons/fa';

interface EmptyPageFillerProps {
  pageType: 'business-investor' | 'skilled-worker' | 'study-abroad' | 'performance-dashboard' | 'referral-program' | 'testimonials' | 'trust-badges' | 'vanhsya-promise';
}

const pageConfigs = {
  'business-investor': {
    icon: FaBriefcase,
    title: 'Business Investor Immigration',
    subtitle: 'Start your business journey in your dream country',
    description: 'Comprehensive business immigration services for entrepreneurs and investors looking to establish or expand their business internationally.',
    features: [
      'Investment visa programs',
      'Business plan development',
      'Market analysis and research',
      'Legal structure setup',
      'Ongoing business support'
    ],
    cta: 'Start Your Business Journey',
    color: 'from-green-600 to-emerald-600'
  },
  'skilled-worker': {
    icon: FaRocket,
    title: 'Skilled Worker Immigration',
    subtitle: 'Fast-track your career globally',
    description: 'Expert guidance for skilled professionals seeking international career opportunities through various skilled worker visa programs.',
    features: [
      'Skills assessment and evaluation',
      'Job market analysis',
      'Resume optimization',
      'Interview preparation',
      'Post-arrival career support'
    ],
    cta: 'Advance Your Career',
    color: 'from-blue-600 to-cyan-600'
  },
  'study-abroad': {
    icon: FaGraduationCap,
    title: 'Study Abroad Programs',
    subtitle: 'Education without borders',
    description: 'Complete study abroad solutions from university selection to post-graduation work permits and permanent residency pathways.',
    features: [
      'University selection guidance',
      'Application assistance',
      'Scholarship opportunities',
      'Student visa processing',
      'Post-study work permits'
    ],
    cta: 'Start Your Education Journey',
    color: 'from-purple-600 to-indigo-600'
  },
  'performance-dashboard': {
    icon: FaShieldAlt,
    title: 'Performance Dashboard',
    subtitle: 'Real-time immigration analytics',
    description: 'Advanced analytics and performance metrics for your immigration journey with real-time updates and predictive insights.',
    features: [
      'Real-time application tracking',
      'Success probability analytics',
      'Processing time predictions',
      'Document status monitoring',
      'Performance benchmarking'
    ],
    cta: 'View Dashboard',
    color: 'from-orange-600 to-red-600'
  },
  'referral-program': {
    icon: FaUsers,
    title: 'Referral Rewards Program',
    subtitle: 'Earn while you help others',
    description: 'Join our referral program and earn rewards for helping friends and family achieve their immigration dreams.',
    features: [
      'Earn up to $500 per referral',
      'Tiered reward system',
      'Real-time tracking',
      'Instant payouts',
      'Exclusive bonuses'
    ],
    cta: 'Join Referral Program',
    color: 'from-pink-600 to-rose-600'
  },
  'testimonials': {
    icon: FaHome,
    title: 'Success Stories',
    subtitle: '50,000+ dreams fulfilled',
    description: 'Read inspiring stories from our clients who successfully immigrated to their dream countries with VANHSYA\'s expert guidance.',
    features: [
      '99.2% success rate',
      'Stories from 195+ countries',
      'Video testimonials',
      'Before and after journeys',
      'Expert case studies'
    ],
    cta: 'Read Success Stories',
    color: 'from-teal-600 to-green-600'
  },
  'trust-badges': {
    icon: FaShieldAlt,
    title: 'Trust & Certifications',
    subtitle: 'Your security is our priority',
    description: 'VANHSYA is certified and trusted by government authorities, professional bodies, and thousands of satisfied clients worldwide.',
    features: [
      'Government certified consultants',
      'ISO 27001 security certified',
      'ICCRC registered members',
      'BBB A+ rating',
      'Industry awards and recognition'
    ],
    cta: 'View Certifications',
    color: 'from-indigo-600 to-purple-600'
  },
  'vanhsya-promise': {
    icon: FaGlobe,
    title: 'The VANHSYA Promise',
    subtitle: 'Your success is guaranteed',
    description: 'Our commitment to your immigration success backed by industry-leading guarantees, transparent processes, and unwavering support.',
    features: [
      '100% money-back guarantee',
      'Transparent pricing',
      '24/7 expert support',
      'No hidden fees',
      'Success-based pricing options'
    ],
    cta: 'Learn About Our Promise',
    color: 'from-yellow-600 to-orange-600'
  }
};

const EmptyPageFiller: React.FC<EmptyPageFillerProps> = ({ pageType }) => {
  const config = pageConfigs[pageType];
  const IconComponent = config.icon;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${config.color} text-white`}>
      <div className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <IconComponent className="text-4xl text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4">{config.title}</h1>
          <p className="text-2xl text-white/90 mb-8">{config.subtitle}</p>
          <p className="text-lg text-white/80 max-w-3xl mx-auto">{config.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-bold mb-6">Key Features</h2>
            <div className="space-y-4">
              {config.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4 bg-white/10 backdrop-blur-lg rounded-xl p-4"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                  <span className="text-lg">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20"
          >
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold">Ready to Get Started?</h3>
              <p className="text-white/80">
                Take the first step towards your immigration success with our expert guidance and proven track record.
              </p>
              
              <div className="grid grid-cols-2 gap-4 my-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">99.2%</div>
                  <div className="text-sm text-white/70">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-300">50K+</div>
                  <div className="text-sm text-white/70">Happy Clients</div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-white text-gray-900 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors"
              >
                {config.cta}
              </motion.button>

              <div className="flex justify-center gap-4 pt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/20 hover:bg-white/30 px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Free Consultation
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/20 hover:bg-white/30 px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Learn More
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
              <div className="text-2xl font-bold text-yellow-300">24/7</div>
              <div className="text-sm text-white/70">Expert Support</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
              <div className="text-2xl font-bold text-green-300">195+</div>
              <div className="text-sm text-white/70">Countries Served</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
              <div className="text-2xl font-bold text-blue-300">15+</div>
              <div className="text-sm text-white/70">Years Experience</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
              <div className="text-2xl font-bold text-purple-300">100%</div>
              <div className="text-sm text-white/70">Money Back</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EmptyPageFiller;