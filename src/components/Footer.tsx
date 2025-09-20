'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import VanhsyaLogo from './VanhsyaLogo';
import { 
  Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin,
  Sparkles, Globe, Shield, Award, Crown, Star, Rocket, Heart,
  ArrowRight
} from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: '#1877F2' },
    { icon: Twitter, href: '#', label: 'Twitter', color: '#1DA1F2' },
    { icon: Instagram, href: '#', label: 'Instagram', color: '#E4405F' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: '#0A66C2' },
    { icon: Youtube, href: '#', label: 'YouTube', color: '#FF0000' }
  ];

  const services = [
    { name: 'Business Visa', href: '/services/business-visa' },
    { name: 'Tourist Visa', href: '/services/tourist-visa' },
    { name: 'Work Visa', href: '/services/work-visa' },
    { name: 'Study Visa', href: '/services/study-visa' },
    { name: 'Family Visa', href: '/services/family-visa' },
    { name: 'Permanent Residence', href: '/services/permanent-residence' },
    { name: 'All Services', href: '/services' }
  ];

  const countries = [
    { name: 'Canada Immigration', href: '/countries/canada', flag: '🇨🇦' },
    { name: 'Australia Visa', href: '/countries/australia', flag: '🇦🇺' },
    { name: 'USA Green Card', href: '/countries/usa', flag: '🇺🇸' },
    { name: 'UK Opportunities', href: '/countries/uk', flag: '🇬🇧' },
    { name: 'New Zealand', href: '/countries/new-zealand', flag: '🇳🇿' },
    { name: 'Germany Migration', href: '/countries/germany', flag: '🇩🇪' }
  ];

  const aiServices = [
    { name: 'AI Migration Assistant', href: '/ai-tools/migration-assistant', icon: '🤖' },
    { name: 'Document Wizard', href: '/ai-tools/document-wizard', icon: '📄' },
    { name: 'Eligibility Calculator', href: '/ai-tools/eligibility-calculator', icon: '🧮' },
    { name: 'AI Chatbot Support', href: '/ai-tools/chatbot', icon: '💬' },
    { name: 'Checklist Assistant', href: '/ai-tools/checklist-assistant', icon: '✅' },
    { name: 'Scam Shield Verifier', href: '/ai-tools/scam-shield', icon: '🛡️' }
  ];

  const awards = [
    { icon: Crown, text: "World's #1 AI Platform" },
    { icon: Star, text: "99.8% Success Rate" },
    { icon: Award, text: "50K+ Happy Clients" },
    { icon: Shield, text: "Military-Grade Security" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  const socialVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 20
      }
    }
  };

  return (
    <footer className="relative bg-gradient-to-br from-slate-950 via-indigo-950/90 to-purple-950/80 overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        {/* Primary Gradient Orbs */}
        <motion.div 
          className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-500/15 via-blue-500/20 to-purple-500/15 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-r from-rose-500/15 via-pink-500/20 to-purple-500/15 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.7, 0.4, 0.7],
            rotate: [360, 180, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Secondary Accent Orbs */}
        <motion.div 
          className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-teal-500/15 rounded-full blur-2xl"
          animate={{
            scale: [0.8, 1.1, 0.8],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Animated Mesh Pattern */}
        <div className="absolute inset-0 opacity-20">
          <motion.div
            className="w-full h-full"
            style={{
              backgroundImage: `
                radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 75% 75%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.05) 0%, transparent 50%)
              `
            }}
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative z-10 max-w-7xl mx-auto px-6 py-20"
      >
        {/* Awards Section */}
        <motion.div 
          variants={itemVariants}
          className="mb-16 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                className="relative group flex flex-col items-center p-6 bg-gradient-to-br from-slate-800/60 via-slate-900/40 to-indigo-900/30 rounded-2xl border border-slate-700/50 backdrop-blur-sm overflow-hidden"
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: 'rgba(59, 130, 246, 0.15)',
                  boxShadow: '0 20px 60px rgba(59, 130, 246, 0.4)'
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Animated Background Glow */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                  }}
                  style={{ backgroundSize: '200% 100%' }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                
                <motion.div
                  className="relative z-10 w-14 h-14 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 shadow-lg"
                  animate={{ 
                    rotate: [0, 360],
                    boxShadow: [
                      '0 0 20px rgba(59, 130, 246, 0.3)',
                      '0 0 40px rgba(147, 51, 234, 0.5)',
                      '0 0 20px rgba(59, 130, 246, 0.3)'
                    ]
                  }}
                  transition={{ 
                    rotate: { duration: 12, repeat: Infinity, ease: "linear" },
                    boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  <award.icon className="w-7 h-7 text-white drop-shadow-lg" />
                </motion.div>
                <span className="relative z-10 text-sm font-bold bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent text-center leading-tight">
                  {award.text}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <VanhsyaLogo size={64} animated={true} />
              <div>
                <motion.h2 
                  className="text-3xl font-black bg-gradient-to-r from-purple-400 to-gold-400 bg-clip-text text-transparent"
                  animate={{ 
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                  }}
                  style={{ backgroundSize: '200% 100%' }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  VANHSYA
                </motion.h2>
                <div className="text-purple-300 font-semibold">AI Migration Platform</div>
              </div>
            </div>
            
            <p className="text-slate-300 mb-6 leading-relaxed">
              The world's most powerful AI-driven migration platform. Experience quantum processing, 
              99.8% success rate, and revolutionary service that redefines possibility in global migration.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              {[
                { icon: Phone, text: '+1-800-VANHSYA', href: 'tel:+18008264792' },
                { icon: Mail, text: 'support@vanhsya.com', href: 'mailto:support@vanhsya.com' },
                { icon: MapPin, text: 'Global HQ, Toronto, Canada', href: '#' }
              ].map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.href}
                  className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  <contact.icon className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                  <span>{contact.text}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent mb-6 flex items-center gap-2">
              <motion.div
                className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center"
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <Sparkles className="w-4 h-4 text-white" />
              </motion.div>
              Services
            </h3>
            <div className="space-y-3">
              {services.map((service, index) => (
                <motion.a
                  key={index}
                  href={service.href}
                  className="block text-slate-300 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 hover:bg-clip-text transition-all duration-300 group relative"
                  whileHover={{ x: 8, scale: 1.02 }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div
                    className="absolute -left-2 top-1/2 w-1 h-0 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full group-hover:h-4 transition-all duration-300"
                    style={{ transform: 'translateY(-50%)' }}
                  />
                  {service.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
                            <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
                <div className="space-y-3">
                  <Link href="/about" className="block text-gray-300 hover:text-white transition-colors">
                    About Us
                  </Link>
                  <Link href="/contact" className="block text-gray-300 hover:text-white transition-colors">
                    Contact
                  </Link>
                  <Link href="/blog" className="block text-gray-300 hover:text-white transition-colors">
                    Blog
                  </Link>
                  <Link href="/faq" className="block text-gray-300 hover:text-white transition-colors">
                    FAQ
                  </Link>
                  <Link href="/success-stories" className="block text-gray-300 hover:text-white transition-colors">
                    Success Stories
                  </Link>
                  <Link href="/careers" className="block text-gray-300 hover:text-white transition-colors">
                    Careers
                  </Link>
                  <Link href="/sitemap-page" className="block text-gray-300 hover:text-white transition-colors">
                    Sitemap
                  </Link>
                </div>
          </motion.div>

          {/* Countries */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold bg-gradient-to-r from-white via-emerald-200 to-teal-200 bg-clip-text text-transparent mb-6 flex items-center gap-2">
              <motion.div
                className="w-6 h-6 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center"
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <Globe className="w-4 h-4 text-white" />
              </motion.div>
              Countries
            </h3>
            <div className="space-y-3">
              {countries.map((country, index) => (
                <motion.a
                  key={index}
                  href={country.href}
                  className="flex text-slate-300 hover:text-transparent hover:bg-gradient-to-r hover:from-emerald-400 hover:to-teal-400 hover:bg-clip-text transition-all duration-300 group items-center gap-2 relative"
                  whileHover={{ x: 8, scale: 1.02 }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div
                    className="absolute -left-2 top-1/2 w-1 h-0 bg-gradient-to-b from-emerald-400 to-teal-400 rounded-full group-hover:h-4 transition-all duration-300"
                    style={{ transform: 'translateY(-50%)' }}
                  />
                  <motion.div
                    className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
                    whileHover={{ x: 2 }}
                  >
                    <ArrowRight className="w-4 h-4 text-emerald-400" />
                  </motion.div>
                  {country.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* AI Services */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-6 flex items-center gap-2">
              <motion.div
                className="w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center"
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 6, repeat: Infinity, ease: "linear" },
                  scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <Sparkles className="w-4 h-4 text-white" />
              </motion.div>
              AI Services
            </h3>
            <div className="space-y-3">
              {aiServices.map((service, index) => (
                <motion.a
                  key={index}
                  href={service.href}
                  className="flex text-slate-300 hover:text-transparent hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 hover:bg-clip-text transition-all duration-300 group items-center gap-2 relative"
                  whileHover={{ x: 8, scale: 1.02 }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div
                    className="absolute -left-2 top-1/2 w-1 h-0 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full group-hover:h-4 transition-all duration-300"
                    style={{ transform: 'translateY(-50%)' }}
                  />
                  <motion.div
                    className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
                    whileHover={{ x: 2 }}
                  >
                    <ArrowRight className="w-4 h-4 text-purple-400" />
                  </motion.div>
                  {service.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Newsletter Section */}
        <motion.div 
          variants={itemVariants}
          className="relative mt-16 p-8 bg-gradient-to-r from-blue-600/30 via-purple-600/25 to-pink-600/20 rounded-3xl border border-blue-500/40 backdrop-blur-sm overflow-hidden"
        >
          {/* Animated Background Pattern */}
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(147, 51, 234, 0.2) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)
              `
            }}
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          
          <div className="relative z-10 text-center mb-6">
            <motion.h3 
              className="text-2xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent mb-2"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              style={{ backgroundSize: '200% 100%' }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              Stay Updated with AI Migration Insights
            </motion.h3>
            <p className="text-blue-200">Get the latest updates, success stories, and migration opportunities directly to your inbox.</p>
          </div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <motion.input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 bg-slate-800/60 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-slate-800/80 transition-all backdrop-blur-sm"
              whileFocus={{ scale: 1.02, borderColor: '#60a5fa' }}
            />
            <motion.button
              className="relative px-8 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold rounded-xl flex items-center gap-2 justify-center group overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <span className="relative flex items-center gap-2">
                Subscribe
                <motion.div
                  animate={{ x: [0, 2, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Rocket className="w-4 h-4" />
                </motion.div>
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Social Media & Bottom Section */}
        <motion.div 
          variants={itemVariants}
          className="mt-16 pt-8 border-t border-slate-700/50"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Media */}
            <div className="flex items-center gap-4">
              <span className="text-slate-300 font-semibold">Follow Us:</span>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    variants={socialVariants}
                    initial="hidden"
                    whileInView="visible"
                    transition={{ delay: index * 0.1 }}
                    className="w-12 h-12 bg-slate-800/50 rounded-xl flex items-center justify-center hover:bg-slate-700/50 transition-all group"
                    whileHover={{ 
                      scale: 1.1, 
                      backgroundColor: social.color + '20',
                      boxShadow: `0 0 20px ${social.color}40`
                    }}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center">
              <p className="text-slate-400 flex items-center gap-2">
                Made with <Heart className="w-4 h-4 text-red-500" /> by VANHSYA Team
              </p>
              <p className="text-slate-500 text-sm mt-1">
                © 2024 VANHSYA. All rights reserved. | Privacy Policy | Terms of Service
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
