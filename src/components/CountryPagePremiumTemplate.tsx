'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Phone, 
  Mail, 
  MapPin, 
  Users, 
  TrendingUp, 
  Globe, 
  Star, 
  CheckCircle, 
  ChevronDown, 
  ChevronUp,
  Calendar,
  DollarSign,
  Award,
  Shield,
  Clock,
  Briefcase,
  GraduationCap,
  Heart,
  Building,
  Zap
} from 'lucide-react';

// Country data interfaces
export interface CountryStats {
  population: string;
  gdpPerCapita: string;
  lifeQuality: string;
  languages: string[];
  currency: string;
  timezone: string;
  capital: string;
  immigrantsPerYear: string;
  averageSalary: string;
  unemploymentRate: string;
  costOfLiving: string;
  successRate: string;
}

export interface ImmigrationProgram {
  id: string;
  name: string;
  category: string;
  type: string;
  description: string;
  processingTime: string;
  successRate: number;
  minPoints: number | null;
  price: string;
  eligibility: string[];
  benefits: string[];
  steps: string[];
  icon: any;
  color: string;
  bgGlow: string;
  popular?: boolean;
}

export interface Province {
  name: string;
  capital: string;
  population: string;
  flag: string;
  opportunities: string;
}

export interface LivingCost {
  category: string;
  cost: string;
  description: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: any;
  color: string;
}

export interface CountryData {
  name: string;
  flag: string;
  flagEmoji: string;
  stats: CountryStats;
  immigrationPrograms: ImmigrationProgram[];
  provinces: Province[];
  livingCosts: LivingCost[];
  benefits: Benefit[];
  heroTitle: string;
  heroSubtitle: string;
  ctaTitle: string;
  ctaDescription: string;
  phoneNumber: string;
  backgroundGradient: string;
  primaryColor: string;
  secondaryColor: string;
}

interface CountryPagePremiumTemplateProps {
  countryData: CountryData;
}

const CountryPagePremiumTemplate: React.FC<CountryPagePremiumTemplateProps> = ({ countryData }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [expandedProgram, setExpandedProgram] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const {
    name,
    flag,
    flagEmoji,
    stats,
    immigrationPrograms,
    provinces,
    livingCosts,
    benefits,
    heroTitle,
    heroSubtitle,
    ctaTitle,
    ctaDescription,
    phoneNumber,
    backgroundGradient,
    primaryColor,
    secondaryColor
  } = countryData;

  return (
    <div className="min-h-screen bg-neutral-950 text-white overflow-hidden">
      {/* Navigation Header */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/80 backdrop-blur-md border-b border-neutral-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                VANHSYA
              </span>
              <span className="text-lg">{flag}</span>
              <span className="text-neutral-300">{name}</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button 
                onClick={() => scrollToSection('overview')}
                className="text-neutral-300 hover:text-white transition-colors"
              >
                Overview
              </button>
              <button 
                onClick={() => scrollToSection('programs')}
                className="text-neutral-300 hover:text-white transition-colors"
              >
                Programs
              </button>
              <button 
                onClick={() => scrollToSection('provinces')}
                className="text-neutral-300 hover:text-white transition-colors"
              >
                Regions
              </button>
              <button 
                onClick={() => scrollToSection('costs')}
                className="text-neutral-300 hover:text-white transition-colors"
              >
                Living Costs
              </button>
              <a 
                href={`tel:${phoneNumber}`}
                className="bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <Phone className="w-4 h-4 inline mr-2" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Animated Background */}
      <div className={`fixed inset-0 ${backgroundGradient} opacity-50`} />
      
      {/* Floating Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl opacity-10"
            initial={{ 
              x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 0, 
              y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : 0,
              rotate: 0 
            }}
            animate={{ 
              y: [0, -100, 0],
              rotate: [0, 180, 360],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ 
              duration: 10 + i * 2, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: i * 2
            }}
          >
            {flagEmoji}
          </motion.div>
        ))}
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="text-8xl mb-8 animate-pulse">{flag}</div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              {heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-neutral-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              {heroSubtitle}
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {[
                { label: 'Population', value: stats.population, icon: Users },
                { label: 'GDP per Capita', value: stats.gdpPerCapita, icon: TrendingUp },
                { label: 'Life Quality', value: stats.lifeQuality, icon: Star },
                { label: 'Success Rate', value: stats.successRate, icon: CheckCircle }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="bg-neutral-900/50 backdrop-blur-sm rounded-xl p-6 border border-neutral-800 hover:border-blue-500/50 transition-all duration-300"
                >
                  <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-neutral-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              onClick={() => scrollToSection('programs')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105"
            >
              Explore Immigration Programs
              <ArrowRight className="w-5 h-5 inline ml-2" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="relative z-10 bg-neutral-950/90 backdrop-blur-sm">
        {/* Navigation Tabs */}
        <div className="sticky top-16 z-40 bg-neutral-900/95 backdrop-blur-md border-b border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-8 overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview', icon: Globe },
                { id: 'programs', label: 'Immigration Programs', icon: Briefcase },
                { id: 'provinces', label: 'Regions', icon: MapPin },
                { id: 'costs', label: 'Living Costs', icon: DollarSign },
                { id: 'benefits', label: 'Benefits', icon: Star }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-400'
                      : 'border-transparent text-neutral-400 hover:text-white'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <AnimatePresence mode="wait">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                id="overview"
                className="space-y-12"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold mb-4">Why Choose {name}?</h2>
                  <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                    Discover what makes {name} one of the world's most desirable destinations for immigrants and professionals.
                  </p>
                </div>

                {/* Detailed Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    { label: 'Population', value: stats.population, desc: 'Total residents', icon: Users },
                    { label: 'GDP per Capita', value: stats.gdpPerCapita, desc: 'Economic prosperity', icon: TrendingUp },
                    { label: 'Life Quality Index', value: stats.lifeQuality, desc: 'Global ranking', icon: Star },
                    { label: 'Languages', value: stats.languages.join(', '), desc: 'Official languages', icon: Globe },
                    { label: 'Currency', value: stats.currency, desc: 'Local currency', icon: DollarSign },
                    { label: 'Average Salary', value: stats.averageSalary, desc: 'Annual income', icon: Briefcase },
                    { label: 'Unemployment Rate', value: stats.unemploymentRate, desc: 'Job market health', icon: TrendingUp },
                    { label: 'Cost of Living', value: stats.costOfLiving, desc: 'Relative to global average', icon: DollarSign },
                    { label: 'Success Rate', value: stats.successRate, desc: 'Immigration approval', icon: CheckCircle }
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-neutral-900/50 backdrop-blur-sm rounded-xl p-6 border border-neutral-800 hover:border-blue-500/50 transition-all duration-300"
                    >
                      <div className="flex items-center mb-4">
                        <stat.icon className="w-6 h-6 text-blue-400 mr-3" />
                        <h3 className="text-lg font-semibold">{stat.label}</h3>
                      </div>
                      <div className="text-2xl font-bold text-white mb-2">{stat.value}</div>
                      <div className="text-neutral-400 text-sm">{stat.desc}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Immigration Programs Tab */}
            {activeTab === 'programs' && (
              <motion.div
                key="programs"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                id="programs"
                className="space-y-8"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold mb-4">Immigration Programs</h2>
                  <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                    Choose from our comprehensive range of immigration programs designed to match your unique profile and goals.
                  </p>
                </div>

                {/* Program Categories */}
                <div className="flex flex-wrap gap-4 mb-8">
                  {['All', 'Work', 'Study', 'Business', 'Family', 'Investment'].map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedProgram(category === 'All' ? null : category.toLowerCase())}
                      className={`px-6 py-3 rounded-full transition-all duration-300 ${
                        (selectedProgram === null && category === 'All') || 
                        selectedProgram === category.toLowerCase()
                          ? 'bg-blue-500 text-white shadow-lg'
                          : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Programs Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {immigrationPrograms
                    .filter(program => !selectedProgram || program.type === selectedProgram)
                    .map((program, index) => (
                      <motion.div
                        key={program.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className={`relative bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-8 border border-neutral-700 hover:border-blue-500/50 transition-all duration-300 group ${
                          program.popular ? 'ring-2 ring-yellow-500/50' : ''
                        }`}
                      >
                        {program.popular && (
                          <div className="absolute -top-3 left-6 bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-1 rounded-full text-sm font-semibold text-black">
                            Most Popular
                          </div>
                        )}

                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center space-x-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-r ${program.color} ${program.bgGlow}`}>
                              <program.icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-white mb-1">{program.name}</h3>
                              <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300">
                                {program.category}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-400">{program.successRate}%</div>
                            <div className="text-xs text-neutral-400">Success Rate</div>
                          </div>
                        </div>

                        <p className="text-neutral-300 mb-6 leading-relaxed">{program.description}</p>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="bg-neutral-800/50 rounded-lg p-4">
                            <div className="flex items-center mb-2">
                              <Clock className="w-4 h-4 text-blue-400 mr-2" />
                              <span className="text-sm text-neutral-400">Processing Time</span>
                            </div>
                            <div className="font-semibold text-white">{program.processingTime}</div>
                          </div>
                          <div className="bg-neutral-800/50 rounded-lg p-4">
                            <div className="flex items-center mb-2">
                              <DollarSign className="w-4 h-4 text-green-400 mr-2" />
                              <span className="text-sm text-neutral-400">Starting Price</span>
                            </div>
                            <div className="font-semibold text-white">{program.price}</div>
                          </div>
                        </div>

                        {program.minPoints && (
                          <div className="mb-6">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-neutral-400">Minimum Points Required</span>
                              <span className="font-bold text-yellow-400">{program.minPoints}</span>
                            </div>
                            <div className="w-full bg-neutral-700 rounded-full h-2">
                              <div 
                                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                                style={{ width: `${Math.min((program.minPoints / 600) * 100, 100)}%` }}
                              />
                            </div>
                          </div>
                        )}

                        <button
                          onClick={() => setExpandedProgram(expandedProgram === program.id ? null : program.id)}
                          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
                        >
                          <span>View Details</span>
                          {expandedProgram === program.id ? 
                            <ChevronUp className="w-4 h-4" /> : 
                            <ChevronDown className="w-4 h-4" />
                          }
                        </button>

                        <AnimatePresence>
                          {expandedProgram === program.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="mt-6 space-y-6 border-t border-neutral-700 pt-6"
                            >
                              {/* Eligibility Requirements */}
                              <div>
                                <h4 className="text-lg font-semibold mb-3 flex items-center">
                                  <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                                  Eligibility Requirements
                                </h4>
                                <ul className="space-y-2">
                                  {program.eligibility.map((req, idx) => (
                                    <li key={idx} className="flex items-start space-x-3">
                                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                                      <span className="text-neutral-300">{req}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Benefits */}
                              <div>
                                <h4 className="text-lg font-semibold mb-3 flex items-center">
                                  <Star className="w-5 h-5 text-yellow-400 mr-2" />
                                  Key Benefits
                                </h4>
                                <ul className="space-y-2">
                                  {program.benefits.map((benefit, idx) => (
                                    <li key={idx} className="flex items-start space-x-3">
                                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                                      <span className="text-neutral-300">{benefit}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Process Steps */}
                              <div>
                                <h4 className="text-lg font-semibold mb-3 flex items-center">
                                  <ArrowRight className="w-5 h-5 text-purple-400 mr-2" />
                                  Application Process
                                </h4>
                                <div className="space-y-3">
                                  {program.steps.map((step, idx) => (
                                    <div key={idx} className="flex items-start space-x-4">
                                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                                        {idx + 1}
                                      </div>
                                      <span className="text-neutral-300 pt-1">{step}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                </div>
              </motion.div>
            )}

            {/* Provinces/Regions Tab */}
            {activeTab === 'provinces' && (
              <motion.div
                key="provinces"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                id="provinces"
                className="space-y-8"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold mb-4">Explore Regions</h2>
                  <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                    Discover the diverse regions of {name}, each offering unique opportunities and lifestyle experiences.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {provinces.map((province, index) => (
                    <motion.div
                      key={province.name}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-6 border border-neutral-700 hover:border-blue-500/50 transition-all duration-300 group"
                    >
                      <div className="text-center mb-6">
                        <div className="text-4xl mb-4">{province.flag}</div>
                        <h3 className="text-xl font-bold text-white mb-2">{province.name}</h3>
                        <p className="text-neutral-400">Capital: {province.capital}</p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-neutral-400">Population</span>
                          <span className="font-semibold text-white">{province.population}</span>
                        </div>
                        <div className="border-t border-neutral-700 pt-4">
                          <span className="text-neutral-400 text-sm">Key Opportunities</span>
                          <p className="text-white font-medium mt-1">{province.opportunities}</p>
                        </div>
                      </div>

                      <button className="w-full mt-6 bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30 py-3 rounded-lg font-semibold text-blue-300 hover:bg-blue-500/30 transition-all duration-300">
                        Learn More
                      </button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Living Costs Tab */}
            {activeTab === 'costs' && (
              <motion.div
                key="costs"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                id="costs"
                className="space-y-8"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold mb-4">Cost of Living</h2>
                  <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                    Plan your budget with our comprehensive breakdown of living expenses in {name}.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {livingCosts.map((cost, index) => (
                    <motion.div
                      key={cost.category}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-6 border border-neutral-700 hover:border-green-500/50 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">{cost.category}</h3>
                        <div className="text-2xl font-bold text-green-400">{cost.cost}</div>
                      </div>
                      <p className="text-neutral-400">{cost.description}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Healthcare Highlight */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="bg-gradient-to-r from-green-900/20 to-blue-900/20 rounded-2xl p-8 border border-green-500/30"
                >
                  <div className="flex items-center mb-6">
                    <Shield className="w-8 h-8 text-green-400 mr-4" />
                    <h3 className="text-2xl font-bold text-white">Healthcare Benefits</h3>
                  </div>
                  <p className="text-neutral-300 text-lg leading-relaxed">
                    As a resident of {name}, you'll have access to world-class healthcare services. 
                    The healthcare system provides comprehensive coverage for essential medical services, 
                    ensuring peace of mind for you and your family.
                  </p>
                </motion.div>
              </motion.div>
            )}

            {/* Benefits Tab */}
            {activeTab === 'benefits' && (
              <motion.div
                key="benefits"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                id="benefits"
                className="space-y-8"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold mb-4">Life in {name}</h2>
                  <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                    Discover the incredible benefits and lifestyle advantages that await you in {name}.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit.title}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-6 border border-neutral-700 hover:border-purple-500/50 transition-all duration-300 group"
                    >
                      <div className="flex items-center mb-4">
                        <benefit.icon className={`w-8 h-8 ${benefit.color} mr-4`} />
                        <h3 className="text-xl font-bold text-white">{benefit.title}</h3>
                      </div>
                      <p className="text-neutral-300 leading-relaxed">{benefit.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom CTA Section */}
      <section className="relative py-20 bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              {ctaTitle}
            </h2>
            <p className="text-xl text-neutral-300 mb-12 leading-relaxed">
              {ctaDescription}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href={`tel:${phoneNumber}`}
                className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-3"
              >
                <Phone className="w-5 h-5" />
                <span>Call {phoneNumber}</span>
              </a>
              
              <a
                href="mailto:info@vanhsya.com"
                className="bg-neutral-800 border border-neutral-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-neutral-700 transition-all duration-300 flex items-center space-x-3"
              >
                <Mail className="w-5 h-5" />
                <span>Send Email</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CountryPagePremiumTemplate;