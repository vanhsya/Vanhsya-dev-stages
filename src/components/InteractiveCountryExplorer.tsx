'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Image from 'next/image';
import { 
  MapPin, 
  Clock, 
  Users, 
  TrendingUp, 
  Award, 
  ArrowRight,
  CheckCircle,
  DollarSign,
  Globe
} from 'lucide-react';

const countries = [
  {
    id: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    image: '/images/countries/canada.jpg',
    tagline: 'Your Northern Opportunity',
    description: 'World-class healthcare, excellent education system, and welcoming immigration policies make Canada a top destination.',
    programs: [
      { name: 'Express Entry', processingTime: '6-8 months', successRate: 98.7 },
      { name: 'Provincial Nominee', processingTime: '12-18 months', successRate: 96.5 },
      { name: 'Start-up Visa', processingTime: '12-16 months', successRate: 94.2 },
      { name: 'Family Sponsorship', processingTime: '8-12 months', successRate: 99.1 }
    ],
    stats: {
      population: '38.2M',
      gdpPerCapita: '$52,051',
      lifeQuality: '9.2/10',
      languages: 'English, French'
    },
    highlights: [
      'Universal Healthcare',
      'Path to Citizenship',
      'High Quality of Life',
      'Multicultural Society',
      'Strong Economy'
    ],
    color: 'from-red-500 to-red-600',
    bgGlow: 'bg-red-500/10',
  },
  {
    id: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    image: '/images/countries/australia.jpg',
    tagline: 'Land Down Under Dreams',
    description: 'Stunning landscapes, vibrant cities, and a relaxed lifestyle combined with excellent career opportunities.',
    programs: [
      { name: 'Skilled Independent', processingTime: '8-12 months', successRate: 97.2 },
      { name: 'Employer Nominated', processingTime: '6-10 months', successRate: 98.5 },
      { name: 'Business Innovation', processingTime: '12-18 months', successRate: 92.8 },
      { name: 'Global Talent', processingTime: '4-8 months', successRate: 95.1 }
    ],
    stats: {
      population: '25.7M',
      gdpPerCapita: '$55,060',
      lifeQuality: '9.4/10',
      languages: 'English'
    },
    highlights: [
      'Work-Life Balance',
      'Beautiful Climate',
      'High Salaries',
      'Quality Education',
      'Safe Environment'
    ],
    color: 'from-green-500 to-emerald-600',
    bgGlow: 'bg-green-500/10',
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    image: '/images/countries/uk.jpg',
    tagline: 'Gateway to Europe',
    description: 'Rich history, world-renowned universities, and a thriving economy with global business connections.',
    programs: [
      { name: 'Skilled Worker', processingTime: '3-8 months', successRate: 96.5 },
      { name: 'Global Talent', processingTime: '3-5 months', successRate: 94.8 },
      { name: 'Innovator Visa', processingTime: '6-9 months', successRate: 89.2 },
      { name: 'Graduate Route', processingTime: '2-4 months', successRate: 98.9 }
    ],
    stats: {
      population: '67.5M',
      gdpPerCapita: '$46,344',
      lifeQuality: '8.9/10',
      languages: 'English'
    },
    highlights: [
      'Historic Universities',
      'NHS Healthcare',
      'Cultural Heritage',
      'Financial Hub',
      'European Access'
    ],
    color: 'from-blue-600 to-indigo-700',
    bgGlow: 'bg-blue-500/10',
  },
  {
    id: 'germany',
    name: 'Germany',
    flag: '🇩🇪',
    image: '/images/countries/germany.jpg',
    tagline: 'Engineering Excellence',
    description: 'Europe\'s economic powerhouse with exceptional engineering opportunities and comprehensive social benefits.',
    programs: [
      { name: 'EU Blue Card', processingTime: '2-4 months', successRate: 95.8 },
      { name: 'Skilled Workers', processingTime: '3-6 months', successRate: 93.4 },
      { name: 'Job Seeker Visa', processingTime: '2-3 months', successRate: 87.6 },
      { name: 'Self Employment', processingTime: '4-8 months', successRate: 84.2 }
    ],
    stats: {
      population: '83.2M',
      gdpPerCapita: '$50,206',
      lifeQuality: '9.1/10',
      languages: 'German, English'
    },
    highlights: [
      'Strong Economy',
      'Excellent Benefits',
      'Work-Life Balance',
      'Innovation Hub',
      'Central Location'
    ],
    color: 'from-amber-500 to-orange-600',
    bgGlow: 'bg-amber-500/10',
  },
];

export default function InteractiveCountryExplorer() {
  const [activeCountry, setActiveCountry] = useState(countries[0]);
  const [selectedProgram, setSelectedProgram] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  // Button click handlers
  const handleCheckEligibility = () => {
    // Navigate to consultation page with pre-filled country
    window.location.href = `/consultation?country=${activeCountry.id}&program=${activeCountry.programs[selectedProgram].name}`;
  };

  const handleCostCalculator = () => {
    // Navigate to cost calculator or open modal
    window.location.href = `/cost-calculator?country=${activeCountry.id}`;
  };

  const handleCityGuide = () => {
    // Navigate to city guide for the selected country
    window.location.href = `/countries/${activeCountry.id}/cities`;
  };

  const handleBookConsultation = () => {
    // Navigate to consultation booking
    window.location.href = '/consultation';
  };

  const handleExploreAllCountries = () => {
    // Navigate to countries overview page
    window.location.href = '/countries';
  };

  return (
    <section 
      ref={containerRef}
      className="relative py-24 lg:py-32 bg-gradient-to-b from-neutral-950 to-neutral-900 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      {/* Enhanced Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Geometric Shapes */}
        {Array.from({ length: 8 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 12 + i * 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className={`w-20 h-20 border-2 ${
              i % 3 === 0 ? 'border-purple-500/30 rounded-full' : 
              i % 3 === 1 ? 'border-indigo-500/30 rotate-45' : 
              'border-violet-500/30 rounded-lg rotate-12'
            } backdrop-blur-sm`} />
          </motion.div>
        ))}
        
        {/* Floating Particles */}
        {Array.from({ length: 12 }, (_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full opacity-40"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium text-sm mb-6"
          >
            <Globe className="w-4 h-4" />
            Global Destinations
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Explore Your Next
            <span className="block bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Home Country
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-neutral-300 leading-relaxed"
          >
            Discover immigration opportunities across 195+ countries with real-time data, 
            success rates, and personalized pathway recommendations.
          </motion.p>
        </div>

        {/* Enhanced Country Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {countries.map((country, index) => (
            <motion.button
              key={country.id}
              onClick={() => {
                setActiveCountry(country);
                setSelectedProgram(0);
              }}
              className={`relative flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all duration-500 overflow-hidden group ${
                activeCountry.id === country.id
                  ? 'bg-gradient-to-r from-purple-600/20 to-indigo-600/20 border-purple-500/50 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-neutral-900/60 border-neutral-800 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-900/80'
              }`}
              whileHover={{ 
                scale: 1.05,
                y: -2,
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Animated background glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                animate={activeCountry.id === country.id ? { opacity: 1 } : { opacity: 0 }}
              />
              
              {/* Animated flag with bounce */}
              <motion.span 
                className="text-2xl relative z-10"
                whileHover={{ 
                  scale: 1.2,
                  rotate: [0, -10, 10, 0],
                }}
                transition={{ duration: 0.3 }}
              >
                {country.flag}
              </motion.span>
              
              <span className="font-semibold relative z-10">{country.name}</span>
              
              {/* Active indicator */}
              {activeCountry.id === country.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-indigo-500"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCountry.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-12 items-start"
          >
            {/* Left Side - Enhanced Country Info */}
            <div className="space-y-8">
              {/* Country Header with Enhanced Animations */}
              <motion.div 
                className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/40 backdrop-blur-xl border border-neutral-800/50 rounded-2xl p-8 relative overflow-hidden group"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated background glow */}
                <motion.div
                  className={`absolute inset-0 ${activeCountry.bgGlow} blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                />
                
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <motion.span 
                    className="text-4xl"
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    {activeCountry.flag}
                  </motion.span>
                  <div>
                    <motion.h3 
                      className="text-3xl font-bold text-white"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      {activeCountry.name}
                    </motion.h3>
                    <motion.p 
                      className="text-purple-400 text-lg"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                    >
                      {activeCountry.tagline}
                    </motion.p>
                  </div>
                </div>
                
                <motion.p 
                  className="text-neutral-300 text-lg leading-relaxed mb-6 relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {activeCountry.description}
                </motion.p>

                {/* Enhanced Stats Grid */}
                <div className="grid grid-cols-2 gap-4 relative z-10">
                  {Object.entries(activeCountry.stats).map(([key, value], index) => (
                    <motion.div 
                      key={key} 
                      className="bg-neutral-800/50 rounded-xl p-4 hover:bg-neutral-800/70 transition-all duration-300 group/stat"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)"
                      }}
                    >
                      <div className="text-sm text-neutral-400 capitalize mb-1 group-hover/stat:text-purple-400 transition-colors">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="text-white font-semibold group-hover/stat:text-purple-300 transition-colors">{value}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Enhanced Highlights */}
              <motion.div 
                className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/40 backdrop-blur-xl border border-neutral-800/50 rounded-2xl p-8 relative overflow-hidden group"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated background pattern */}
                <motion.div
                  className="absolute inset-0 opacity-5"
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  style={{
                    backgroundImage: "radial-gradient(circle, rgba(147, 51, 234, 0.3) 1px, transparent 1px)",
                    backgroundSize: "20px 20px"
                  }}
                />
                
                <h4 className="text-xl font-bold text-white mb-6 relative z-10">Why Choose {activeCountry.name}?</h4>
                <div className="grid grid-cols-1 gap-3 relative z-10">
                  {activeCountry.highlights.map((highlight, index) => (
                    <motion.div
                      key={highlight}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-800/30 transition-all duration-300 group/highlight"
                      whileHover={{ x: 10 }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.3 }}
                      >
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 group-hover/highlight:text-green-300" />
                      </motion.div>
                      <span className="text-neutral-300 group-hover/highlight:text-white transition-colors">{highlight}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Side - Enhanced Immigration Programs */}
            <div className="space-y-6">
              <motion.div 
                className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/40 backdrop-blur-xl border border-neutral-800/50 rounded-2xl p-8 relative overflow-hidden"
                whileHover={{ 
                  scale: 1.01,
                  boxShadow: "0 25px 50px rgba(0, 0, 0, 0.4)"
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated mesh gradient background */}
                <motion.div
                  className="absolute inset-0 opacity-10"
                  animate={{
                    background: [
                      "radial-gradient(circle at 20% 50%, rgba(147, 51, 234, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(79, 70, 229, 0.3) 0%, transparent 50%)",
                      "radial-gradient(circle at 80% 80%, rgba(147, 51, 234, 0.3) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(79, 70, 229, 0.3) 0%, transparent 50%)",
                      "radial-gradient(circle at 20% 50%, rgba(147, 51, 234, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(79, 70, 229, 0.3) 0%, transparent 50%)"
                    ]
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                />
                
                <h4 className="text-2xl font-bold text-white mb-6 relative z-10">Immigration Programs</h4>
                
                {/* Enhanced Program Tabs */}
                <div className="flex flex-wrap gap-2 mb-6 relative z-10">
                  {activeCountry.programs.map((program, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setSelectedProgram(index)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 relative overflow-hidden ${
                        selectedProgram === index
                          ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                          : 'bg-neutral-800/60 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-300'
                      }`}
                      whileHover={{ 
                        scale: 1.05,
                        y: -2
                      }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      {/* Active tab indicator */}
                      {selectedProgram === index && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg"
                          initial={false}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{program.name}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Enhanced Selected Program Details */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedProgram}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
                    className="bg-neutral-800/30 rounded-xl p-6 relative overflow-hidden group/program"
                  >
                    {/* Animated border glow */}
                    <motion.div
                      className="absolute inset-0 rounded-xl"
                      animate={{
                        boxShadow: [
                          "inset 0 0 0 1px rgba(147, 51, 234, 0.2)",
                          "inset 0 0 0 1px rgba(147, 51, 234, 0.4)",
                          "inset 0 0 0 1px rgba(147, 51, 234, 0.2)"
                        ]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                    />
                    
                    <div className="flex items-center justify-between mb-4 relative z-10">
                      <motion.h5 
                        className="text-xl font-bold text-white"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        {activeCountry.programs[selectedProgram].name}
                      </motion.h5>
                      <motion.div 
                        className="flex items-center gap-2 text-green-400"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <TrendingUp className="w-4 h-4" />
                        </motion.div>
                        <span className="text-sm font-medium">
                          {activeCountry.programs[selectedProgram].successRate}% Success
                        </span>
                      </motion.div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6 mb-6 relative z-10">
                      <motion.div 
                        className="flex items-center gap-3 p-3 rounded-lg bg-neutral-900/30 hover:bg-neutral-900/50 transition-all duration-300"
                        whileHover={{ scale: 1.05, x: 5 }}
                      >
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        >
                          <Clock className="w-5 h-5 text-purple-400" />
                        </motion.div>
                        <div>
                          <div className="text-xs text-neutral-400">Processing Time</div>
                          <div className="text-white font-medium">
                            {activeCountry.programs[selectedProgram].processingTime}
                          </div>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        className="flex items-center gap-3 p-3 rounded-lg bg-neutral-900/30 hover:bg-neutral-900/50 transition-all duration-300"
                        whileHover={{ scale: 1.05, x: 5 }}
                      >
                        <motion.div
                          animate={{ 
                            scale: [1, 1.2, 1],
                            rotate: [0, 10, -10, 0]
                          }}
                          transition={{ 
                            duration: 3, 
                            repeat: Infinity,
                            repeatType: "reverse"
                          }}
                        >
                          <Award className="w-5 h-5 text-amber-400" />
                        </motion.div>
                        <div>
                          <div className="text-xs text-neutral-400">Success Rate</div>
                          <div className="text-white font-medium">
                            {activeCountry.programs[selectedProgram].successRate}%
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    <motion.button
                      onClick={handleCheckEligibility}
                      whileHover={{ 
                        scale: 1.02,
                        boxShadow: "0 10px 30px rgba(147, 51, 234, 0.3)"
                      }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 relative overflow-hidden group/button"
                    >
                      {/* Button shine effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 3
                        }}
                      />
                      <span className="relative z-10">Check Eligibility</span>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ 
                          duration: 1.5,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }}
                      >
                        <ArrowRight className="w-4 h-4 relative z-10" />
                      </motion.div>
                    </motion.button>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Enhanced Quick Actions */}
              <div className="grid grid-cols-2 gap-4">
                <motion.button
                  onClick={handleCostCalculator}
                  whileHover={{ 
                    scale: 1.05,
                    y: -5,
                    boxShadow: "0 15px 30px rgba(0, 0, 0, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/40 backdrop-blur-xl border border-neutral-800/50 rounded-xl p-6 text-left hover:border-green-500/30 transition-all duration-500 relative overflow-hidden group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  {/* Animated background glow */}
                  <motion.div
                    className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  
                  <motion.div
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    <DollarSign className="w-8 h-8 text-green-400 mb-3 relative z-10" />
                  </motion.div>
                  <h5 className="text-white font-semibold mb-2 relative z-10">Cost Calculator</h5>
                  <p className="text-neutral-400 text-sm relative z-10">Estimate your total immigration costs</p>
                </motion.button>

                <motion.button
                  onClick={handleCityGuide}
                  whileHover={{ 
                    scale: 1.05,
                    y: -5,
                    boxShadow: "0 15px 30px rgba(0, 0, 0, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-br from-neutral-900/80 to-neutral-900/40 backdrop-blur-xl border border-neutral-800/50 rounded-xl p-6 text-left hover:border-blue-500/30 transition-all duration-500 relative overflow-hidden group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                >
                  {/* Animated background glow */}
                  <motion.div
                    className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  
                  <motion.div
                    animate={{ 
                      y: [0, -5, 0],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    <MapPin className="w-8 h-8 text-blue-400 mb-3 relative z-10" />
                  </motion.div>
                  <h5 className="text-white font-semibold mb-2 relative z-10">City Guide</h5>
                  <p className="text-neutral-400 text-sm relative z-10">Explore cities and lifestyle options</p>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Enhanced Bottom CTA Section */}
        <motion.div 
          className="mt-20 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          {/* Animated gradient background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-indigo-600/20 to-purple-600/20 rounded-3xl"
            animate={{
              background: [
                "linear-gradient(45deg, rgba(147, 51, 234, 0.2) 0%, rgba(79, 70, 229, 0.2) 50%, rgba(147, 51, 234, 0.2) 100%)",
                "linear-gradient(225deg, rgba(147, 51, 234, 0.2) 0%, rgba(79, 70, 229, 0.2) 50%, rgba(147, 51, 234, 0.2) 100%)",
                "linear-gradient(45deg, rgba(147, 51, 234, 0.2) 0%, rgba(79, 70, 229, 0.2) 50%, rgba(147, 51, 234, 0.2) 100%)"
              ]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
          
          {/* Floating orbs */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full opacity-30"
                animate={{
                  x: [0, 100, -50, 0],
                  y: [0, -80, 50, 0],
                  scale: [1, 1.5, 0.8, 1],
                  opacity: [0.3, 0.6, 0.2, 0.3]
                }}
                transition={{
                  duration: 8 + i * 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: i * 0.5
                }}
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 2) * 40}%`
                }}
              />
            ))}
          </div>
          
          <div className="relative z-10 bg-gradient-to-br from-neutral-900/90 to-neutral-900/70 backdrop-blur-xl border border-neutral-800/50 rounded-3xl p-12">
            <motion.h3 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              Ready to Start Your{' '}
              <motion.span
                className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                style={{
                  backgroundSize: "200% 200%"
                }}
              >
                Journey
              </motion.span>
              ?
            </motion.h3>
            
            <motion.p 
              className="text-xl text-neutral-300 mb-10 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.6 }}
            >
              Get personalized guidance from our immigration experts and take the first step 
              towards your new life abroad.
            </motion.p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button
                onClick={handleBookConsultation}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(147, 51, 234, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 px-8 rounded-xl flex items-center gap-3 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.8 }}
              >
                {/* Button shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 4
                  }}
                />
                <span className="relative z-10">Book Free Consultation</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <ArrowRight className="w-5 h-5 relative z-10" />
                </motion.div>
              </motion.button>
              
              <motion.button
                onClick={handleExploreAllCountries}
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "rgba(147, 51, 234, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-neutral-700 text-white font-bold py-4 px-8 rounded-xl flex items-center gap-3 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 relative overflow-hidden group"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 2.0 }}
              >
                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <span className="relative z-10">Explore All Countries</span>
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <Globe className="w-5 h-5 relative z-10" />
                </motion.div>
              </motion.button>
            </div>
            
            {/* Trust indicators */}
            <motion.div 
              className="flex flex-wrap justify-center items-center gap-8 mt-12 pt-8 border-t border-neutral-800/50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.2 }}
            >
              <motion.div 
                className="flex items-center gap-2 text-neutral-400"
                whileHover={{ scale: 1.1, color: "#ffffff" }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <CheckCircle className="w-5 h-5" />
                </motion.div>
                <span className="text-sm font-medium">195+ Countries</span>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-2 text-neutral-400"
                whileHover={{ scale: 1.1, color: "#ffffff" }}
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <Users className="w-5 h-5" />
                </motion.div>
                <span className="text-sm font-medium">Expert Guidance</span>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-2 text-neutral-400"
                whileHover={{ scale: 1.1, color: "#ffffff" }}
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <Award className="w-5 h-5" />
                </motion.div>
                <span className="text-sm font-medium">Proven Success</span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
