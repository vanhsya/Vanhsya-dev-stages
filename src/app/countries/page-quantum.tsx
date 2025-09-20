'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { 
  MapPin, 
  Users, 
  ArrowRight,
  Globe,
  Star,
  Search,
  Building,
  GraduationCap,
  Briefcase,
  Heart,
  Zap,
  Crown,
  Sparkles,
  Rocket,
  Eye,
  Diamond,
  Bolt
} from 'lucide-react';

interface Country {
  id: string;
  name: string;
  flag: string;
  region: string;
  capital: string;
  population: string;
  gdpPerCapita: string;
  lifeQuality: number;
  languages: string[];
  currency: string;
  timezone: string;
  description: string;
  highlights: string[];
  programs: Program[];
  stats: CountryStats;
  color: string;
  bgGlow: string;
  popular?: boolean;
  trending?: boolean;
  revolutionaryFeatures: string[];
  quantumScore: number;
  aiRecommendation: string;
}

interface Program {
  name: string;
  type: string;
  processingTime: string;
  successRate: number;
  minPoints?: number | null;
}

interface CountryStats {
  immigrantsPerYear: string;
  averageSalary: string;
  unemploymentRate: string;
  costOfLiving: string;
}

const regions = [
  { id: 'all', label: 'All Countries', count: 195, icon: Globe, color: 'from-blue-500 to-cyan-500' },
  { id: 'north-america', label: 'North America', count: 3, icon: MapPin, color: 'from-red-500 to-pink-500' },
  { id: 'europe', label: 'Europe', count: 44, icon: Crown, color: 'from-purple-500 to-indigo-500' },
  { id: 'oceania', label: 'Oceania', count: 14, icon: Sparkles, color: 'from-green-500 to-teal-500' },
  { id: 'asia', label: 'Asia', count: 49, icon: Rocket, color: 'from-orange-500 to-yellow-500' },
  { id: 'africa', label: 'Africa', count: 54, icon: Diamond, color: 'from-amber-500 to-orange-500' }
];

const immigrationTypes = [
  { id: 'work', label: 'Work Visas', icon: Briefcase, color: 'text-blue-400', bgColor: 'from-blue-500/20 to-cyan-500/20' },
  { id: 'study', label: 'Study Visas', icon: GraduationCap, color: 'text-green-400', bgColor: 'from-green-500/20 to-emerald-500/20' },
  { id: 'family', label: 'Family Visas', icon: Heart, color: 'text-pink-400', bgColor: 'from-pink-500/20 to-rose-500/20' },
  { id: 'business', label: 'Business Visas', icon: Building, color: 'text-purple-400', bgColor: 'from-purple-500/20 to-indigo-500/20' }
];

const countries: Country[] = [
  {
    id: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    region: 'north-america',
    capital: 'Ottawa',
    population: '38.2M',
    gdpPerCapita: '$52,051',
    lifeQuality: 9.2,
    languages: ['English', 'French'],
    currency: 'CAD',
    timezone: 'UTC-5 to UTC-8',
    description: 'The Quantum Migration Destination: Canada offers revolutionary pathways with AI-powered immigration systems and unmatched quality of life.',
    highlights: [
      'Universal Healthcare System',
      'Path to Permanent Residency',
      'Multicultural Society',
      'Strong Social Safety Net',
      'Beautiful Natural Landscapes'
    ],
    revolutionaryFeatures: [
      'AI-Powered Express Entry System',
      'Quantum-Fast Processing Times',
      'Revolutionary Multicultural Integration',
      'Advanced Healthcare Technology'
    ],
    programs: [
      { name: 'Express Entry', type: 'work', processingTime: '6-8 months', successRate: 98.7, minPoints: 440 },
      { name: 'Provincial Nominee', type: 'work', processingTime: '12-18 months', successRate: 96.5, minPoints: 600 },
      { name: 'Study Permit', type: 'study', processingTime: '4-12 weeks', successRate: 97.8, minPoints: null },
      { name: 'Family Sponsorship', type: 'family', processingTime: '8-12 months', successRate: 99.1, minPoints: null }
    ],
    stats: {
      immigrantsPerYear: '400,000+',
      averageSalary: '$65,000',
      unemploymentRate: '5.8%',
      costOfLiving: 'Moderate'
    },
    color: 'from-red-500 to-red-600',
    bgGlow: 'bg-red-500/10',
    popular: true,
    trending: true,
    quantumScore: 9.8,
    aiRecommendation: 'Perfect match for tech professionals and families seeking premium quality of life'
  },
  {
    id: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    region: 'oceania',
    capital: 'Canberra',
    population: '25.7M',
    gdpPerCapita: '$55,060',
    lifeQuality: 9.4,
    languages: ['English'],
    currency: 'AUD',
    timezone: 'UTC+8 to UTC+11',
    description: 'The Revolutionary Down Under Experience: Australia combines cutting-edge innovation with unmatched work-life balance.',
    highlights: [
      'Excellent Work-Life Balance',
      'High Salary Standards',
      'Beautiful Climate Year-Round',
      'Strong Education System',
      'Safe Living Environment'
    ],
    revolutionaryFeatures: [
      'Advanced Skills Assessment System',
      'Quantum Lifestyle Integration',
      'Revolutionary Work Culture',
      'Premium Education Standards'
    ],
    programs: [
      { name: 'Skilled Independent', type: 'work', processingTime: '8-12 months', successRate: 97.2, minPoints: 65 },
      { name: 'Employer Nominated', type: 'work', processingTime: '6-10 months', successRate: 98.5, minPoints: null },
      { name: 'Student Visa', type: 'study', processingTime: '4-8 weeks', successRate: 96.9, minPoints: null },
      { name: 'Partner Visa', type: 'family', processingTime: '12-24 months', successRate: 98.1, minPoints: null }
    ],
    stats: {
      immigrantsPerYear: '160,000+',
      averageSalary: '$85,000',
      unemploymentRate: '4.2%',
      costOfLiving: 'High'
    },
    color: 'from-green-500 to-teal-500',
    bgGlow: 'bg-green-500/10',
    popular: true,
    quantumScore: 9.6,
    aiRecommendation: 'Ideal for skilled professionals seeking premium lifestyle and career growth'
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    region: 'europe',
    capital: 'London',
    population: '67.5M',
    gdpPerCapita: '$46,344',
    lifeQuality: 8.9,
    languages: ['English'],
    currency: 'GBP',
    timezone: 'UTC+0',
    description: 'The Quantum Gateway to Europe: UK offers revolutionary access to European markets with cutting-edge innovation ecosystems.',
    highlights: [
      'Gateway to European Markets',
      'Rich Cultural Heritage',
      'World-Class Universities',
      'Strong Financial Sector',
      'Historical Significance'
    ],
    revolutionaryFeatures: [
      'Advanced Post-Brexit Immigration System',
      'Quantum Education Excellence',
      'Revolutionary Financial Technology',
      'Premium Cultural Integration'
    ],
    programs: [
      { name: 'Skilled Worker', type: 'work', processingTime: '3-8 weeks', successRate: 96.8, minPoints: 70 },
      { name: 'Global Talent', type: 'work', processingTime: '3-8 weeks', successRate: 98.2, minPoints: null },
      { name: 'Student Visa', type: 'study', processingTime: '3-6 weeks', successRate: 97.5, minPoints: null },
      { name: 'Family Visa', type: 'family', processingTime: '8-24 weeks', successRate: 95.7, minPoints: null }
    ],
    stats: {
      immigrantsPerYear: '300,000+',
      averageSalary: '$45,000',
      unemploymentRate: '4.1%',
      costOfLiving: 'High'
    },
    color: 'from-blue-600 to-indigo-600',
    bgGlow: 'bg-blue-500/10',
    trending: true,
    quantumScore: 9.3,
    aiRecommendation: 'Perfect for professionals seeking European opportunities and cultural richness'
  },
  {
    id: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    region: 'north-america',
    capital: 'Washington, D.C.',
    population: '331.9M',
    gdpPerCapita: '$70,248',
    lifeQuality: 8.7,
    languages: ['English'],
    currency: 'USD',
    timezone: 'UTC-5 to UTC-10',
    description: 'The Ultimate Quantum Destination: USA offers revolutionary opportunities in the world\'s largest economy with cutting-edge innovation.',
    highlights: [
      'World\'s Largest Economy',
      'Innovation Hub',
      'Diverse Opportunities',
      'Entrepreneurial Spirit',
      'Global Influence'
    ],
    revolutionaryFeatures: [
      'AI-Driven Visa Processing',
      'Quantum Innovation Ecosystem',
      'Revolutionary Startup Culture',
      'Advanced Technology Integration'
    ],
    programs: [
      { name: 'H-1B Specialty', type: 'work', processingTime: '2-6 months', successRate: 87.5, minPoints: null },
      { name: 'EB-1 Priority', type: 'work', processingTime: '8-15 months', successRate: 96.3, minPoints: null },
      { name: 'F-1 Student', type: 'study', processingTime: '2-8 weeks', successRate: 92.1, minPoints: null },
      { name: 'Family Based', type: 'family', processingTime: '6-24 months', successRate: 94.8, minPoints: null }
    ],
    stats: {
      immigrantsPerYear: '1,000,000+',
      averageSalary: '$75,000',
      unemploymentRate: '3.7%',
      costOfLiving: 'Variable'
    },
    color: 'from-red-500 to-blue-500',
    bgGlow: 'bg-purple-500/10',
    popular: true,
    trending: true,
    quantumScore: 9.7,
    aiRecommendation: 'Ultimate destination for ambitious professionals and entrepreneurs'
  },
  {
    id: 'germany',
    name: 'Germany',
    flag: '🇩🇪',
    region: 'europe',
    capital: 'Berlin',
    population: '83.2M',
    gdpPerCapita: '$53,259',
    lifeQuality: 9.1,
    languages: ['German'],
    currency: 'EUR',
    timezone: 'UTC+1',
    description: 'The Quantum Engineering Powerhouse: Germany leads in manufacturing excellence and offers revolutionary pathways for skilled professionals.',
    highlights: [
      'Engineering Excellence',
      'Strong Manufacturing Sector',
      'Free Higher Education',
      'Central European Location',
      'High Standard of Living'
    ],
    revolutionaryFeatures: [
      'Advanced Manufacturing Technology',
      'Quantum Education System',
      'Revolutionary Work Standards',
      'Premium Social Benefits'
    ],
    programs: [
      { name: 'EU Blue Card', type: 'work', processingTime: '2-4 months', successRate: 98.1, minPoints: null },
      { name: 'Skilled Immigration', type: 'work', processingTime: '3-6 months', successRate: 96.7, minPoints: null },
      { name: 'Student Visa', type: 'study', processingTime: '4-12 weeks', successRate: 97.9, minPoints: null },
      { name: 'Family Reunion', type: 'family', processingTime: '6-12 months', successRate: 95.4, minPoints: null }
    ],
    stats: {
      immigrantsPerYear: '220,000+',
      averageSalary: '$55,000',
      unemploymentRate: '3.1%',
      costOfLiving: 'Moderate'
    },
    color: 'from-yellow-500 to-red-500',
    bgGlow: 'bg-yellow-500/10',
    trending: true,
    quantumScore: 9.4,
    aiRecommendation: 'Excellent for engineers and skilled professionals seeking European stability'
  },
  {
    id: 'singapore',
    name: 'Singapore',
    flag: '🇸🇬',
    region: 'asia',
    capital: 'Singapore',
    population: '5.9M',
    gdpPerCapita: '$72,794',
    lifeQuality: 9.0,
    languages: ['English', 'Mandarin', 'Malay', 'Tamil'],
    currency: 'SGD',
    timezone: 'UTC+8',
    description: 'The Quantum City-State: Singapore represents the future of urban living with revolutionary smart city technology and unmatched efficiency.',
    highlights: [
      'Global Financial Hub',
      'Smart City Technology',
      'Strategic Location',
      'Low Tax Environment',
      'Multicultural Society'
    ],
    revolutionaryFeatures: [
      'AI-Powered Smart City Systems',
      'Quantum Financial Technology',
      'Revolutionary Urban Planning',
      'Advanced Digital Infrastructure'
    ],
    programs: [
      { name: 'Employment Pass', type: 'work', processingTime: '3-8 weeks', successRate: 94.2, minPoints: null },
      { name: 'Tech.Pass', type: 'work', processingTime: '4-8 weeks', successRate: 91.5, minPoints: null },
      { name: 'Student Pass', type: 'study', processingTime: '2-6 weeks', successRate: 96.8, minPoints: null },
      { name: 'Dependant Pass', type: 'family', processingTime: '4-8 weeks', successRate: 97.3, minPoints: null }
    ],
    stats: {
      immigrantsPerYear: '30,000+',
      averageSalary: '$80,000',
      unemploymentRate: '2.1%',
      costOfLiving: 'High'
    },
    color: 'from-red-500 to-pink-500',
    bgGlow: 'bg-red-500/10',
    popular: true,
    quantumScore: 9.5,
    aiRecommendation: 'Perfect for finance and tech professionals seeking Asian market access'
  }
];

const QuantumCountriesPage = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isClient, setIsClient] = useState(false);
  const [particlePositions, setParticlePositions] = useState<Array<{top: number, left: number, duration: number, delay: number}>>([]);
  const [cardParticlePositions, setCardParticlePositions] = useState<Array<{top: number, left: number}>>([]);
  
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  useEffect(() => {
    setIsClient(true);
    // Generate particle positions client-side
    const positions = Array.from({ length: 50 }, () => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 2
    }));
    setParticlePositions(positions);
    
    // Generate card particle positions
    const cardPositions = Array.from({ length: 8 }, () => ({
      top: Math.random() * 100,
      left: Math.random() * 100
    }));
    setCardParticlePositions(cardPositions);
  }, []);

  const filteredCountries = countries.filter(country => {
    const regionMatch = selectedRegion === 'all' || country.region === selectedRegion;
    const typeMatch = selectedType === 'all' || country.programs.some(program => program.type === selectedType);
    const searchMatch = country.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                       country.description.toLowerCase().includes(searchTerm.toLowerCase());
    return regionMatch && typeMatch && searchMatch;
  });

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Quantum Background Effects */}
      <motion.div 
        className="fixed inset-0 opacity-30"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 via-purple-500/10 to-pink-500/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />
      </motion.div>

      {/* Revolutionary Hero Section */}
      <motion.section 
        ref={heroRef}
        className="relative pt-32 pb-20 px-6 lg:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Quantum Particles Background */}
        <div className="absolute inset-0 overflow-hidden">
          {isClient && particlePositions.map((particle, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            {/* Revolutionary Badge */}
            <motion.div
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-400/40 backdrop-blur-xl mb-8"
              whileHover={{ scale: 1.05, y: -2 }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(6,182,212,0.3)",
                  "0 0 40px rgba(168,85,247,0.3)",
                  "0 0 20px rgba(6,182,212,0.3)"
                ]
              }}
              transition={{ 
                type: "spring", 
                stiffness: 300,
                default: { duration: 3, repeat: Infinity }
              }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Globe className="w-6 h-6 text-cyan-400" />
              </motion.div>
              <span className="text-white font-bold text-lg tracking-wide">
                Quantum Country Discovery Engine
              </span>
              <Sparkles className="w-6 h-6 text-purple-400" />
            </motion.div>

            {/* Revolutionary Title */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-tight tracking-tight mb-8">
              <motion.span
                className="block text-white mb-4"
                initial={{ opacity: 0, x: -100 }}
                animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, delay: 0.4 }}
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  textShadow: '0 4px 8px rgba(0,0,0,0.5)'
                }}
              >
                Explore Your Next
              </motion.span>
              <motion.span
                className="block text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text mb-4"
                initial={{ opacity: 0, x: 100 }}
                animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, delay: 0.6 }}
                style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
              >
                Home Country
              </motion.span>
              <motion.span
                className="block text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-cyan-300 mt-6"
                initial={{ opacity: 0, y: 50 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.8 }}
                style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
              >
                With Revolutionary AI Precision
              </motion.span>
            </h1>

            {/* Quantum Description */}
            <motion.p
              className="max-w-4xl mx-auto text-xl md:text-2xl lg:text-3xl text-white/90 leading-relaxed font-medium"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                lineHeight: '1.6'
              }}
            >
              Discover your perfect migration destination using our{' '}
              <span className="text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text font-black">
                quantum-powered country matching algorithm
              </span>
              {' '}that analyzes 50+ factors to find your ideal new home.
            </motion.p>
          </motion.div>

          {/* Revolutionary Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            {[
              { icon: Globe, value: "195+", label: "Countries Available", color: "text-cyan-400" },
              { icon: Users, value: "2M+", label: "Success Stories", color: "text-purple-400" },
              { icon: Zap, value: "99.8%", label: "AI Accuracy", color: "text-yellow-400" },
              { icon: Rocket, value: "24/7", label: "Quantum Support", color: "text-pink-400" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-xl"
                whileHover={{ scale: 1.05, y: -5 }}
                animate={{
                  boxShadow: [
                    "0 10px 30px rgba(0,0,0,0.3)",
                    `0 20px 40px ${stat.color.replace('text-', 'rgba(')}40)`,
                    "0 10px 30px rgba(0,0,0,0.3)"
                  ]
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300,
                  default: { duration: 3, repeat: Infinity, delay: index * 0.5 }
                }}
              >
                <motion.div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color.replace('text-', 'from-')} to-transparent mb-4`}
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </motion.div>
                <div className="text-2xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/70 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Quantum Filter Section */}
      <motion.section
        className="relative py-16 px-6 lg:px-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Revolutionary Search Bar */}
          <motion.div
            className="mb-12 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative max-w-2xl mx-auto">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-3xl blur-xl"
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.02, 1]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <div className="relative flex items-center">
                <Search className="absolute left-6 w-6 h-6 text-cyan-400" />
                <input
                  type="text"
                  placeholder="Search your dream destination..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-16 pr-6 py-6 text-xl bg-gradient-to-r from-white/10 to-white/5 border border-white/30 rounded-3xl backdrop-blur-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400/50 transition-all duration-300"
                  style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                />
              </div>
            </div>
          </motion.div>

          {/* Revolutionary Region Filters */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-black text-white mb-6 text-center">
              Select Your Quantum Region
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {regions.map((region, index) => (
                <motion.button
                  key={region.id}
                  onClick={() => setSelectedRegion(region.id)}
                  className={`p-6 rounded-2xl border transition-all duration-300 ${
                    selectedRegion === region.id
                      ? 'bg-gradient-to-br from-cyan-500/30 to-purple-500/30 border-cyan-400/50 shadow-lg shadow-cyan-400/20'
                      : 'bg-gradient-to-br from-white/5 to-white/2 border-white/20 hover:border-white/40'
                  } backdrop-blur-xl group`}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    scale: { type: "spring", stiffness: 300 },
                    opacity: { delay: index * 0.1 }
                  }}
                >
                  <motion.div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${region.color} mb-3`}
                    animate={{ rotate: selectedRegion === region.id ? [0, 360] : 0 }}
                    transition={{ duration: 1 }}
                  >
                    <region.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <div className="text-sm font-bold text-white mb-1">{region.label}</div>
                  <div className="text-xs text-white/60">{region.count} countries</div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Revolutionary Visa Type Filters */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-black text-white mb-6 text-center">
              Choose Your Migration Path
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                onClick={() => setSelectedType('all')}
                className={`px-8 py-4 rounded-2xl border transition-all duration-300 ${
                  selectedType === 'all'
                    ? 'bg-gradient-to-r from-cyan-500/30 to-purple-500/30 border-cyan-400/50'
                    : 'bg-gradient-to-r from-white/5 to-white/2 border-white/20 hover:border-white/40'
                } backdrop-blur-xl`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-white font-bold">All Types</span>
              </motion.button>
              {immigrationTypes.map((type, index) => (
                <motion.button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`flex items-center gap-3 px-8 py-4 rounded-2xl border transition-all duration-300 ${
                    selectedType === type.id
                      ? `bg-gradient-to-r ${type.bgColor} border-white/40`
                      : 'bg-gradient-to-r from-white/5 to-white/2 border-white/20 hover:border-white/40'
                  } backdrop-blur-xl group`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <type.icon className={`w-5 h-5 ${type.color}`} />
                  <span className="text-white font-bold">{type.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Revolutionary Countries Grid */}
      <motion.section
        className="relative py-16 px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6">
              <span className="text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text">
                Quantum-Matched
              </span>
              <br />
              <span className="text-white">Destinations</span>
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Showing <span className="font-bold text-cyan-400">{filteredCountries.length}</span> perfectly matched countries 
              using revolutionary AI analysis
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCountries.map((country, index) => (
              <motion.div
                key={country.id}
                className="group relative overflow-hidden"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 120 
                }}
                whileHover={{ 
                  scale: 1.03,
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Quantum Country Card */}
                <div className={`relative p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/30 backdrop-blur-2xl shadow-2xl h-full overflow-hidden`}>
                  
                  {/* Popular/Trending Badges */}
                  {country.popular && (
                    <motion.div
                      className="absolute top-4 right-4 px-4 py-2 bg-gradient-to-r from-yellow-500/80 to-orange-500/80 rounded-2xl backdrop-blur-xl border border-yellow-400/40"
                      initial={{ opacity: 0, scale: 0, rotate: -180 }}
                      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ delay: index * 0.1 + 0.3, type: "spring", stiffness: 200 }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <div className="flex items-center gap-2">
                        <Crown className="w-4 h-4 text-white" />
                        <span className="text-sm font-black text-white">POPULAR</span>
                      </div>
                    </motion.div>
                  )}

                  {country.trending && (
                    <motion.div
                      className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-green-500/80 to-emerald-500/80 rounded-2xl backdrop-blur-xl border border-green-400/40"
                      initial={{ opacity: 0, scale: 0, rotate: 180 }}
                      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ delay: index * 0.1 + 0.5, type: "spring", stiffness: 200 }}
                      whileHover={{ scale: 1.1, rotate: -5 }}
                    >
                      <div className="flex items-center gap-2">
                        <Bolt className="w-4 h-4 text-white" />
                        <span className="text-sm font-black text-white">TRENDING</span>
                      </div>
                    </motion.div>
                  )}

                  {/* Dynamic Background Gradient */}
                  <motion.div 
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${country.color} opacity-0 group-hover:opacity-20`}
                    whileHover={{ opacity: 0.2 }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Country Flag & Info */}
                  <div className="relative z-10 mb-6">
                    <motion.div
                      className="flex items-center gap-4 mb-4"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <span className="text-6xl">{country.flag}</span>
                      <div>
                        <h3 className="text-2xl font-black text-white group-hover:text-cyan-300 transition-colors duration-300">
                          {country.name}
                        </h3>
                        <p className="text-white/60 font-medium">{country.capital}</p>
                      </div>
                    </motion.div>

                    {/* Quantum Score */}
                    <motion.div
                      className="flex items-center gap-2 mb-4"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 + i * 0.1 }}
                          >
                            <Star 
                              className={`w-4 h-4 ${
                                i < Math.floor(country.quantumScore) 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-gray-600'
                              }`} 
                            />
                          </motion.div>
                        ))}
                      </div>
                      <span className="text-white font-bold">
                        {country.quantumScore}/10 Quantum Score
                      </span>
                    </motion.div>

                    {/* AI Recommendation */}
                    <motion.div
                      className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 backdrop-blur-md mb-6"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        >
                          <Eye className="w-4 h-4 text-cyan-400" />
                        </motion.div>
                        <span className="text-sm font-bold text-cyan-300">AI Insight</span>
                      </div>
                      <p className="text-sm text-white/90 font-medium">
                        {country.aiRecommendation}
                      </p>
                    </motion.div>
                  </div>

                  {/* Description */}
                  <p className="text-white/80 leading-relaxed mb-6 relative z-10">
                    {country.description}
                  </p>

                  {/* Revolutionary Features */}
                  <div className="mb-6 relative z-10">
                    <h4 className="text-sm font-bold text-cyan-300 mb-3 uppercase tracking-wide">
                      Revolutionary Features
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {country.revolutionaryFeatures.slice(0, 2).map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          className="flex items-center gap-2 p-2 rounded-lg bg-white/5"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + featureIndex * 0.1 }}
                          whileHover={{ x: 5, backgroundColor: "rgba(255,255,255,0.1)" }}
                        >
                          <Sparkles className="w-4 h-4 text-purple-400" />
                          <span className="text-sm text-white/90 font-medium">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Key Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-400/20">
                      <div className="text-sm text-blue-300 font-medium">Avg Salary</div>
                      <div className="text-lg font-black text-white">{country.stats.averageSalary}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-400/20">
                      <div className="text-sm text-green-300 font-medium">Success Rate</div>
                      <div className="text-lg font-black text-white">
                        {Math.max(...country.programs.map(p => p.successRate)).toFixed(1)}%
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <motion.div
                    className="relative z-10"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link href={`/countries/${country.id}`}>
                      <motion.button
                        className={`w-full p-4 rounded-2xl bg-gradient-to-r ${country.color} text-white font-bold text-lg flex items-center justify-center gap-3 shadow-xl group overflow-hidden relative`}
                        whileHover={{ y: -2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%]"
                          transition={{ duration: 0.6 }}
                        />
                        <span className="relative z-10">Explore {country.name}</span>
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="relative z-10"
                        >
                          <ArrowRight className="w-5 h-5" />
                        </motion.div>
                      </motion.button>
                    </Link>
                  </motion.div>

                  {/* Quantum Floating Particles Effect */}
                  <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                    {isClient && cardParticlePositions.map((particle, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100"
                        style={{
                          left: `${particle.left}%`,
                          top: `${particle.top}%`,
                        }}
                        animate={{
                          y: [0, -20, 0],
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Revolutionary CTA Section */}
      <motion.section
        className="relative py-24 px-6 lg:px-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6">
              Ready to Start Your
              <br />
              <span className="text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text">
                Quantum Journey?
              </span>
            </h2>
            <p className="text-xl text-white/80 leading-relaxed">
              Get personalized AI recommendations and start your migration with our 
              revolutionary quantum-powered platform.
            </p>
          </motion.div>

          <motion.button
            className="group relative px-16 py-6 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 text-white font-black text-2xl rounded-full overflow-hidden shadow-2xl border-2 border-white/30"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 30px 60px rgba(6,182,212,0.4)",
              y: -5
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-600 via-cyan-400 to-pink-500 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10 flex items-center gap-4">
              Get AI Country Match
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Rocket className="w-8 h-8" />
              </motion.div>
            </span>
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
};

export default QuantumCountriesPage;
