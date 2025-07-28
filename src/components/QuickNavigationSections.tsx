'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  GlobeAltIcon,
  WrenchScrewdriverIcon,
  SparklesIcon,
  StarIcon,
  CurrencyDollarIcon,
  TrophyIcon,
  DocumentTextIcon,
  PhoneIcon
} from '@heroicons/react/24/outline';

const QuickNavigationSections = () => {
  const serviceCategories = [
    {
      title: "Immigration Services",
      icon: GlobeAltIcon,
      items: [
        { name: "Business Visa", href: "/services/business-visa", badge: "Premium" },
        { name: "Tourist Visa", href: "/services/tourist-visa", badge: "Popular" },
        { name: "Work Visa", href: "/services/work-visa" },
        { name: "Study Visa", href: "/services/study-visa" },
        { name: "Family Visa", href: "/services/family-visa" },
        { name: "Permanent Residence", href: "/services/permanent-residence" }
      ]
    },
    {
      title: "AI-Powered Tools",
      icon: SparklesIcon,
      items: [
        { name: "Eligibility Calculator", href: "/ai-tools/eligibility-calculator", badge: "AI" },
        { name: "Document Wizard", href: "/ai-tools/document-wizard", badge: "Smart" },
        { name: "Scam Detector", href: "/ai-tools/scam-detector", badge: "Security" },
        { name: "Immigration Calculator", href: "/ai-tools/immigration-calculator" },
        { name: "AI Chatbot", href: "/ai-tools/chatbot", badge: "24/7" },
        { name: "AI Innovations", href: "/ai-innovations", badge: "New" }
      ]
    },
    {
      title: "Popular Countries",
      icon: GlobeAltIcon,
      items: [
        { name: "🇨🇦 Canada", href: "/countries/canada", badge: "Express Entry" },
        { name: "🇦🇺 Australia", href: "/countries/australia", badge: "Points System" },
        { name: "🇬🇧 United Kingdom", href: "/countries/uk", badge: "Post-Brexit" },
        { name: "🇺🇸 United States", href: "/countries/usa", badge: "Diverse Visas" },
        { name: "🇩🇪 Germany", href: "/countries/germany", badge: "EU Blue Card" },
        { name: "🇸🇬 Singapore", href: "/countries/singapore", badge: "Business Hub" }
      ]
    },
    {
      title: "Special Features",
      icon: StarIcon,
      items: [
        { name: "Quantum Wallet", href: "/special/quantum-wallet", badge: "Revolutionary" },
        { name: "VANHSYA Difference", href: "/special/vanhsya-difference", badge: "Unique" },
        { name: "Why Choose Us", href: "/special/why-choose-vanhsya" },
        { name: "Referral Program", href: "/referral-program", badge: "Earn Money" },
        { name: "Lucky Draw", href: "/lucky-draw", badge: "Win Prizes" },
        { name: "EMI Payment", href: "/emi-payment", badge: "Easy EMI" }
      ]
    },
    {
      title: "Tools & Resources",
      icon: WrenchScrewdriverIcon,
      items: [
        { name: "Document Checklist", href: "/tools/document-checklist" },
        { name: "Document Generator", href: "/tools/document-generator" },
        { name: "Visa Tracker", href: "/tools/visa-tracker" },
        { name: "Cost Calculator", href: "/tools/cost-calculator" },
        { name: "Client Portal", href: "/portal/dashboard", badge: "Secure" },
        { name: "Success Stories", href: "/success-stories", badge: "Inspiring" }
      ]
    },
    {
      title: "Financial Services",
      icon: CurrencyDollarIcon,
      items: [
        { name: "Earnings Wallet", href: "/earnings-wallet", badge: "Track Income" },
        { name: "EMI Plans", href: "/emi-payment", badge: "0% Interest" },
        { name: "Payment Options", href: "/special/quantum-wallet" },
        { name: "Referral Earnings", href: "/referral-program" },
        { name: "Lottery Voucher", href: "/lottery-voucher", badge: "Bonus" },
        { name: "Enterprise Plans", href: "/enterprise", badge: "Business" }
      ]
    }
  ];

  const quickActions = [
    { name: "Free Consultation", href: "/consultation", icon: PhoneIcon, color: "from-blue-500 to-cyan-500" },
    { name: "Check Eligibility", href: "/ai-tools/eligibility-calculator", icon: DocumentTextIcon, color: "from-purple-500 to-pink-500" },
    { name: "View Success Stories", href: "/success-stories", icon: TrophyIcon, color: "from-green-500 to-emerald-500" },
    { name: "Get Started", href: "/contact", icon: SparklesIcon, color: "from-orange-500 to-red-500" }
  ];

  return (
    <div className="relative py-24 overflow-hidden bg-gradient-to-b from-neutral-900 via-slate-900 to-neutral-950">
      {/* Premium Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-10">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-purple-400 to-cyan-400"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
              }}
              animate={{
                y: [-10, -30, -10],
                opacity: [0.3, 0.7, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-cyan-900/10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Quick Actions */}
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
          >
            Quick Actions
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={action.href}>
                  <div className={`bg-gradient-to-r ${action.color} p-6 rounded-xl text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl`}>
                    <action.icon className="w-8 h-8 mb-3" />
                    <h3 className="font-semibold text-lg">{action.name}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Navigation Categories */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl lg:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Explore All Services
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-xl shadow-lg p-6 hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 border border-white/20 hover:border-purple-400/50"
            >
              <div className="flex items-center mb-4">
                <category.icon className="w-6 h-6 text-purple-400 mr-3" />
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              <div className="space-y-3">
                {category.items.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-white/10 transition-colors group border border-transparent hover:border-purple-400/30"
                  >
                    <span className="text-gray-300 group-hover:text-white font-medium">
                      {item.name}
                    </span>
                    {item.badge && (
                      <span className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-purple-300 border border-purple-400/30 px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Navigation */}
        <div className="mt-16 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 backdrop-blur-md rounded-xl p-8 border border-white/20">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">Need Help Finding What You're Looking For?</h3>
            <p className="text-gray-300 mb-6">Our AI-powered search can help you navigate to any of our 102+ pages instantly</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact"
                className="bg-gradient-to-r from-white/10 to-white/5 text-white px-6 py-3 rounded-lg font-semibold hover:from-white/20 hover:to-white/10 transition-all border border-white/20 backdrop-blur-sm"
              >
                Contact Support
              </Link>
              <Link 
                href="/ai-tools/chatbot"
                className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg"
              >
                Ask AI Assistant
              </Link>
              <Link 
                href="/sitemap-page"
                className="bg-transparent border-2 border-cyan-400/50 text-cyan-400 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-400/10 hover:border-cyan-400 transition-all"
              >
                View All Pages
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickNavigationSections;
