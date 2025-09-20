'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Unlock, 
  Star, 
  Sparkles, 
  Crown, 
  Gem, 
  Zap, 
  Rocket, 
  Target, 
  Trophy, 
  Gift, 
  Calendar, 
  Clock, 
  Users, 
  Globe, 
  Plane, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Home, 
  Heart, 
  Shield, 
  Award, 
  Medal, 
  Flag, 
  Compass, 
  Route, 
  Navigation, 
  Map, 
  Bookmark, 
  Bell, 
  AlertCircle, 
  Info, 
  HelpCircle, 
  CheckCircle, 
  XCircle, 
  Plus, 
  Minus, 
  ArrowRight, 
  ArrowLeft, 
  ChevronRight, 
  ChevronDown, 
  MoreHorizontal, 
  Settings, 
  Share2, 
  Download, 
  Upload, 
  Link, 
  Copy, 
  ExternalLink, 
  Mail, 
  Phone, 
  MessageCircle, 
  Video, 
  Camera, 
  Mic, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  RotateCcw, 
  RefreshCw, 
  Search, 
  Filter, 
  SortAsc, 
  SortDesc, 
  Grid, 
  List, 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  PieChart, 
  LineChart, 
  DollarSign, 
  Euro, 
  PoundSterling, 
  Bitcoin, 
  CreditCard, 
  Wallet, 
  PiggyBank, 
  Banknote, 
  Coins, 
  Calculator, 
  Percent, 
  Hash, 
  AtSign, 
  Asterisk, 
  Slash, 
  Equal, 
  X, 
  Check, 
  Loader, 
  RotateCw, 
  Maximize, 
  Minimize, 
  ZoomIn, 
  ZoomOut, 
  Move, 
  MousePointer, 
  Hand, 
  Fingerprint, 
  Scan, 
  QrCode, 
  Barcode, 
  Database, 
  Server, 
  Cloud, 
  HardDrive, 
  Cpu, 
  MemoryStick, 
  Wifi, 
  Bluetooth, 
  Signal, 
  Battery, 
  Power, 
  Plug, 
  Cable, 
  Usb, 
  Smartphone, 
  Tablet, 
  Laptop, 
  Monitor, 
  Tv, 
  Speaker, 
  Headphones, 
  Gamepad2, 
  Joystick, 
  Dice1, 
  Dice2, 
  Dice3, 
  Dice4, 
  Dice5, 
  Dice6, 
  Spade, 
  Diamond, 
  Club, 
  FileText, 
  File, 
  Folder, 
  Archive, 
  Package, 
  Box, 
  ShoppingCart, 
  ShoppingBag, 
  Store, 
  Building, 
  Building2, 
  Factory, 
  Warehouse, 
  Car, 
  Truck, 
  Bus, 
  Train, 
  Ship, 
  Bike, 
  Footprints, 
  Earth, 
  Sun, 
  Moon, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  Umbrella, 
  Thermometer, 
  Wind, 
  Sunrise, 
  Sunset, 
  Mountain, 
  Trees, 
  Flower, 
  Leaf, 
  Apple, 
  Cherry, 
  Grape, 
  Banana, 
  Carrot, 
  Wheat, 
  Coffee, 
  Wine, 
  Beer, 
  Milk, 
  Egg, 
  Fish, 
  Beef, 
  Pizza, 
  Cake, 
  Cookie, 
  IceCream, 
  Candy, 
  Donut, 
  Popcorn, 
  Sandwich, 
  Salad, 
  Soup, 
  Utensils, 
  ChefHat, 
  CookingPot, 
  Refrigerator, 
  Microwave, 
  Scale, 
  Timer, 
  AlarmClock, 
  Watch, 
  Hourglass, 
  History, 
  SkipBack, 
  SkipForward, 
  FastForward, 
  Rewind, 
  Repeat, 
  Shuffle, 
  Volume, 
  Volume1, 
  MicOff, 
  CameraOff, 
  VideoOff, 
  Image, 
  ImageOff, 
  Film, 
  Clapperboard, 
  Music, 
  Radio, 
  Podcast, 
  Megaphone, 
  BellOff, 
  AlertTriangle, 
  MinusCircle, 
  PlusCircle, 
  PlayCircle, 
  PauseCircle, 
  StopCircle, 
  Square, 
  Circle, 
  Triangle, 
  Hexagon, 
  Octagon, 
  Pentagon
} from 'lucide-react';

interface UpcomingProgram {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'visa' | 'immigration' | 'education' | 'investment' | 'family' | 'business';
  launchDate: Date;
  earlyAccessDate?: Date;
  features: string[];
  benefits: string[];
  targetCountries: string[];
  eligibilityRequirements: string[];
  estimatedProcessingTime: string;
  successRate: number;
  participantLimit: number;
  currentInterest: number;
  priority: 'high' | 'medium' | 'low';
  exclusivity: 'vip' | 'premium' | 'standard';
  revealLevel: 'teaser' | 'partial' | 'full';
  icon: React.ReactNode;
  color: string;
  backgroundImage: string;
  tags: string[];
  testimonials: {
    name: string;
    country: string;
    quote: string;
    rating: number;
  }[];
}

const UpcomingPrograms: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<UpcomingProgram | null>(null);
  const [revealedPrograms, setRevealedPrograms] = useState<Set<string>>(new Set());
  const [userInterests, setUserInterests] = useState<Set<string>>(new Set());
  const [showNotification, setShowNotification] = useState(false);
  const [programs, setPrograms] = useState<UpcomingProgram[]>([]);

  useEffect(() => {
    // Initialize upcoming programs
    setPrograms([
      {
        id: 'quantum-visa',
        title: 'Quantum Visa Program',
        subtitle: 'Next-Generation Immigration Solution',
        description: 'Revolutionary AI-powered visa processing system that reduces application time by 90% using quantum computing and blockchain verification.',
        category: 'visa',
        launchDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
        earlyAccessDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        features: [
          'Quantum-encrypted document processing',
          'AI-powered eligibility prediction',
          'Real-time application tracking',
          'Blockchain-verified credentials',
          'Multi-dimensional risk assessment'
        ],
        benefits: [
          '90% faster processing time',
          '99.7% approval accuracy',
          'Zero document loss guarantee',
          'Real-time status updates',
          'Priority embassy scheduling'
        ],
        targetCountries: ['Canada', 'Australia', 'New Zealand', 'UK', 'USA'],
        eligibilityRequirements: [
          'Minimum 2 years work experience',
          'IELTS 7.0 or equivalent',
          'Clean criminal record',
          'Medical examination',
          'Proof of funds'
        ],
        estimatedProcessingTime: '2-4 weeks',
        successRate: 97.3,
        participantLimit: 500,
        currentInterest: 1247,
        priority: 'high',
        exclusivity: 'vip',
        revealLevel: 'teaser',
        icon: <Zap className="w-8 h-8" />,
        color: 'from-blue-500 to-cyan-500',
        backgroundImage: '/images/quantum-bg.jpg',
        tags: ['AI-Powered', 'Quantum Computing', 'Blockchain', 'Fast-Track'],
        testimonials: [
          {
            name: 'Sarah Chen',
            country: 'Singapore',
            quote: 'The beta version processed my application in just 3 days. Incredible!',
            rating: 5
          },
          {
            name: 'Michael Rodriguez',
            country: 'Mexico',
            quote: 'Most transparent and efficient immigration process I\'ve ever experienced.',
            rating: 5
          }
        ]
      },
      {
        id: 'family-unity',
        title: 'Family Unity Initiative',
        subtitle: 'Reunite Families Faster',
        description: 'Comprehensive family sponsorship program with guaranteed processing timelines and dedicated case managers.',
        category: 'family',
        launchDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
        earlyAccessDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
        features: [
          'Dedicated family case manager',
          'Priority processing queue',
          'Family preparation workshops',
          'Settlement support services',
          'Multi-generational planning'
        ],
        benefits: [
          '50% faster family reunification',
          'Guaranteed processing timeline',
          'Comprehensive settlement support',
          'Multi-language assistance',
          'Post-arrival integration services'
        ],
        targetCountries: ['Canada', 'Australia', 'USA', 'UK'],
        eligibilityRequirements: [
          'Valid family relationship',
          'Sponsor meets income requirements',
          'Clean background checks',
          'Medical examinations',
          'Commitment to support'
        ],
        estimatedProcessingTime: '6-12 months',
        successRate: 94.8,
        participantLimit: 200,
        currentInterest: 856,
        priority: 'high',
        exclusivity: 'premium',
        revealLevel: 'partial',
        icon: <Heart className="w-8 h-8" />,
        color: 'from-pink-500 to-red-500',
        backgroundImage: '/images/family-bg.jpg',
        tags: ['Family Sponsorship', 'Fast-Track', 'Settlement Support'],
        testimonials: [
          {
            name: 'Ahmed Hassan',
            country: 'Egypt',
            quote: 'Finally reunited with my family after 18 months. Worth every penny!',
            rating: 5
          }
        ]
      },
      {
        id: 'investor-elite',
        title: 'Elite Investor Program',
        subtitle: 'Exclusive Investment Immigration',
        description: 'Ultra-premium investment immigration program for high-net-worth individuals seeking citizenship through strategic investments.',
        category: 'investment',
        launchDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
        earlyAccessDate: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000), // 75 days from now
        features: [
          'Personalized investment portfolio',
          'Citizenship pathway guarantee',
          'Concierge relocation services',
          'Tax optimization strategies',
          'Global mobility solutions'
        ],
        benefits: [
          'Guaranteed citizenship pathway',
          'Tax-efficient investment structure',
          'VIP immigration processing',
          'Global business network access',
          'Multi-generational planning'
        ],
        targetCountries: ['Portugal', 'Malta', 'Cyprus', 'Greece', 'Spain'],
        eligibilityRequirements: [
          'Minimum €500,000 investment',
          'Clean source of funds',
          'No criminal record',
          'Health insurance coverage',
          'Commitment to residency'
        ],
        estimatedProcessingTime: '3-6 months',
        successRate: 99.2,
        participantLimit: 50,
        currentInterest: 234,
        priority: 'high',
        exclusivity: 'vip',
        revealLevel: 'teaser',
        icon: <Crown className="w-8 h-8" />,
        color: 'from-yellow-500 to-orange-500',
        backgroundImage: '/images/investor-bg.jpg',
        tags: ['Investment', 'Citizenship', 'VIP Service', 'Tax Optimization'],
        testimonials: [
          {
            name: 'Victoria Sterling',
            country: 'UK',
            quote: 'Exceptional service and results. My entire family now has EU citizenship.',
            rating: 5
          }
        ]
      },
      {
        id: 'student-genius',
        title: 'Student Genius Program',
        subtitle: 'Academic Excellence Pathway',
        description: 'Comprehensive education immigration program combining top-tier university placements with guaranteed post-graduation work permits.',
        category: 'education',
        launchDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000), // 120 days from now
        earlyAccessDate: new Date(Date.now() + 100 * 24 * 60 * 60 * 1000), // 100 days from now
        features: [
          'Guaranteed university admission',
          'Scholarship matching service',
          'Academic mentorship program',
          'Career placement assistance',
          'Post-graduation PR pathway'
        ],
        benefits: [
          'Top university placements',
          'Scholarship opportunities',
          'Career guidance and placement',
          'Permanent residence pathway',
          'Alumni network access'
        ],
        targetCountries: ['Canada', 'Australia', 'USA', 'UK', 'Germany'],
        eligibilityRequirements: [
          'High school diploma or equivalent',
          'English proficiency test',
          'Academic transcripts',
          'Statement of purpose',
          'Financial proof'
        ],
        estimatedProcessingTime: '4-8 weeks',
        successRate: 96.5,
        participantLimit: 300,
        currentInterest: 1456,
        priority: 'medium',
        exclusivity: 'standard',
        revealLevel: 'partial',
        icon: <GraduationCap className="w-8 h-8" />,
        color: 'from-purple-500 to-indigo-500',
        backgroundImage: '/images/student-bg.jpg',
        tags: ['Education', 'University', 'Scholarship', 'Career Path'],
        testimonials: [
          {
            name: 'Raj Patel',
            country: 'India',
            quote: 'Got into my dream university with a full scholarship. Amazing program!',
            rating: 5
          }
        ]
      },
      {
        id: 'business-mogul',
        title: 'Business Mogul Initiative',
        subtitle: 'Entrepreneur Immigration Fast-Track',
        description: 'Accelerated business immigration program for entrepreneurs and startup founders with proven track records.',
        category: 'business',
        launchDate: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000), // 75 days from now
        earlyAccessDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
        features: [
          'Business plan development',
          'Investor matching service',
          'Regulatory compliance support',
          'Market entry strategies',
          'Permanent residence pathway'
        ],
        benefits: [
          'Fast-track business visa',
          'Investor network access',
          'Business mentorship',
          'Market expansion support',
          'Family inclusion options'
        ],
        targetCountries: ['Canada', 'Australia', 'USA', 'UK', 'Singapore'],
        eligibilityRequirements: [
          'Proven business experience',
          'Minimum investment capital',
          'Business plan approval',
          'Language proficiency',
          'Clean background check'
        ],
        estimatedProcessingTime: '3-6 months',
        successRate: 92.7,
        participantLimit: 100,
        currentInterest: 567,
        priority: 'medium',
        exclusivity: 'premium',
        revealLevel: 'full',
        icon: <Briefcase className="w-8 h-8" />,
        color: 'from-green-500 to-emerald-500',
        backgroundImage: '/images/business-bg.jpg',
        tags: ['Business', 'Entrepreneur', 'Investment', 'Fast-Track'],
        testimonials: [
          {
            name: 'Elena Volkov',
            country: 'Russia',
            quote: 'Launched my tech startup in Toronto within 6 months. Incredible support!',
            rating: 5
          }
        ]
      },
      {
        id: 'digital-nomad',
        title: 'Digital Nomad Visa',
        subtitle: 'Work From Anywhere Program',
        description: 'Revolutionary visa program for remote workers and digital nomads seeking flexible immigration solutions.',
        category: 'visa',
        launchDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        earlyAccessDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
        features: [
          'Multi-country validity',
          'Remote work authorization',
          'Tax optimization guidance',
          'Co-working space network',
          'Healthcare coverage'
        ],
        benefits: [
          'Work from multiple countries',
          'Simplified tax obligations',
          'Global healthcare coverage',
          'Networking opportunities',
          'Lifestyle flexibility'
        ],
        targetCountries: ['Portugal', 'Estonia', 'Barbados', 'Dubai', 'Mexico'],
        eligibilityRequirements: [
          'Remote work capability',
          'Minimum income threshold',
          'Health insurance',
          'Clean criminal record',
          'Proof of employment'
        ],
        estimatedProcessingTime: '2-4 weeks',
        successRate: 89.4,
        participantLimit: 1000,
        currentInterest: 2341,
        priority: 'low',
        exclusivity: 'standard',
        revealLevel: 'full',
        icon: <Laptop className="w-8 h-8" />,
        color: 'from-teal-500 to-cyan-500',
        backgroundImage: '/images/nomad-bg.jpg',
        tags: ['Remote Work', 'Flexible', 'Multi-Country', 'Lifestyle'],
        testimonials: [
          {
            name: 'Jake Morrison',
            country: 'USA',
            quote: 'Perfect for my remote consulting business. Freedom to work anywhere!',
            rating: 4
          }
        ]
      }
    ]);

    // Show notification after 2 seconds
    const notificationTimer = setTimeout(() => {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 8000);
    }, 2000);

    return () => clearTimeout(notificationTimer);
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'visa': return <Plane className="w-5 h-5" />;
      case 'immigration': return <Globe className="w-5 h-5" />;
      case 'education': return <GraduationCap className="w-5 h-5" />;
      case 'investment': return <DollarSign className="w-5 h-5" />;
      case 'family': return <Heart className="w-5 h-5" />;
      case 'business': return <Briefcase className="w-5 h-5" />;
      default: return <Star className="w-5 h-5" />;
    }
  };

  const getExclusivityColor = (exclusivity: string) => {
    switch (exclusivity) {
      case 'vip': return 'from-yellow-500 to-orange-500';
      case 'premium': return 'from-purple-500 to-indigo-500';
      case 'standard': return 'from-blue-500 to-cyan-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high': return { color: 'bg-red-500/20 text-red-400 border-red-400/30', label: 'High Priority' };
      case 'medium': return { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-400/30', label: 'Medium Priority' };
      case 'low': return { color: 'bg-green-500/20 text-green-400 border-green-400/30', label: 'Low Priority' };
      default: return { color: 'bg-gray-500/20 text-gray-400 border-gray-400/30', label: 'Standard' };
    }
  };

  const handleRevealProgram = (programId: string) => {
    setRevealedPrograms(prev => new Set([...prev, programId]));
  };

  const handleExpressInterest = (programId: string) => {
    setUserInterests(prev => new Set([...prev, programId]));
    // Update current interest count
    setPrograms(prev => prev.map(program => 
      program.id === programId 
        ? { ...program, currentInterest: program.currentInterest + 1 }
        : program
    ));
  };

  const getDaysUntilLaunch = (launchDate: Date) => {
    const now = new Date();
    const diffTime = launchDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getRevealContent = (program: UpcomingProgram) => {
    const isRevealed = revealedPrograms.has(program.id);
    
    switch (program.revealLevel) {
      case 'teaser':
        return {
          showFeatures: isRevealed,
          showBenefits: false,
          showRequirements: false,
          showTestimonials: false,
          description: isRevealed ? program.description : program.description.substring(0, 100) + '...'
        };
      case 'partial':
        return {
          showFeatures: true,
          showBenefits: isRevealed,
          showRequirements: isRevealed,
          showTestimonials: false,
          description: program.description
        };
      case 'full':
        return {
          showFeatures: true,
          showBenefits: true,
          showRequirements: true,
          showTestimonials: true,
          description: program.description
        };
      default:
        return {
          showFeatures: false,
          showBenefits: false,
          showRequirements: false,
          showTestimonials: false,
          description: program.description.substring(0, 50) + '...'
        };
    }
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-indigo-400/5 to-pink-400/5 rounded-full blur-3xl" />
      </div>

      {/* Notification Alert */}
      {showNotification && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-2xl shadow-2xl border border-purple-400/30"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 animate-spin" />
            <div>
              <div className="font-bold text-lg">🚀 Exclusive Programs Launching Soon!</div>
              <div className="text-sm opacity-90">Limited spots available. Express interest now!</div>
            </div>
            <Bell className="w-6 h-6 animate-bounce" />
          </div>
        </motion.div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-400/20 to-pink-400/20 backdrop-blur-sm rounded-full px-6 py-3 border border-purple-400/30 mb-6">
            <Eye className="w-6 h-6 text-purple-400" />
            <span className="text-purple-400 font-semibold">Exclusive Preview</span>
            <Lock className="w-6 h-6 text-purple-400" />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
              Upcoming Programs
            </span>
            <br />
            <span className="text-white text-3xl md:text-4xl">Limited Access • High Demand</span>
          </h2>
          
          <p className="text-xl text-purple-200 max-w-4xl mx-auto mb-8">
            Get exclusive early access to revolutionary immigration programs before they launch to the public. 
            Limited spots, unlimited possibilities! 🌟
          </p>

          {/* Interest Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { label: 'Programs Launching', value: programs.length.toString(), icon: <Rocket className="w-6 h-6" />, color: 'text-purple-400' },
              { label: 'Total Interest', value: programs.reduce((sum, p) => sum + p.currentInterest, 0).toLocaleString(), icon: <Users className="w-6 h-6" />, color: 'text-pink-400' },
              { label: 'Countries Available', value: '25+', icon: <Globe className="w-6 h-6" />, color: 'text-blue-400' },
              { label: 'Success Rate', value: '95%+', icon: <Trophy className="w-6 h-6" />, color: 'text-yellow-400' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gradient-to-br from-purple-800/50 to-indigo-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/30"
              >
                <div className={`${stat.color} mb-2`}>{stat.icon}</div>
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                <div className="text-purple-200 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const revealContent = getRevealContent(program);
            const priorityBadge = getPriorityBadge(program.priority);
            const daysUntilLaunch = getDaysUntilLaunch(program.launchDate);
            const isInterested = userInterests.has(program.id);
            const isRevealed = revealedPrograms.has(program.id);

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`relative bg-gradient-to-br from-purple-800/30 to-indigo-800/30 backdrop-blur-xl rounded-3xl border border-purple-400/20 overflow-hidden hover:scale-105 transition-all duration-300 ${
                  program.exclusivity === 'vip' ? 'ring-2 ring-yellow-400/30' : ''
                }`}
              >
                {/* Exclusivity Badge */}
                {program.exclusivity === 'vip' && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className={`bg-gradient-to-r ${getExclusivityColor(program.exclusivity)} text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1`}>
                      <Crown className="w-3 h-3" />
                      VIP
                    </div>
                  </div>
                )}

                {/* Background Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 to-indigo-900/80" />
                
                <div className="relative z-10 p-8">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${program.color} text-white`}>
                      {program.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getCategoryIcon(program.category)}
                        <span className="text-purple-200 text-sm capitalize">{program.category}</span>
                        <div className={`px-2 py-1 rounded-lg text-xs font-medium border ${priorityBadge.color}`}>
                          {priorityBadge.label}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-1">{program.title}</h3>
                      <p className="text-purple-200 text-sm">{program.subtitle}</p>
                    </div>
                  </div>

                  {/* Launch Countdown */}
                  <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl p-4 mb-6 border border-purple-400/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-semibold flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Launching In
                      </span>
                      <span className="text-purple-200 text-sm">
                        {program.launchDate.toLocaleDateString()}
                      </span>
                    </div>
                    <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
                      {daysUntilLaunch} Days
                    </div>
                    {program.earlyAccessDate && (
                      <div className="text-sm text-green-400 mt-1">
                        Early access in {getDaysUntilLaunch(program.earlyAccessDate)} days
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <p className="text-purple-200 text-sm leading-relaxed">
                      {revealContent.description}
                    </p>
                    {program.revealLevel === 'teaser' && !isRevealed && (
                      <button
                        onClick={() => handleRevealProgram(program.id)}
                        className="mt-2 text-purple-400 hover:text-purple-300 text-sm font-medium flex items-center gap-1 transition-colors duration-300"
                      >
                        <Eye className="w-4 h-4" />
                        Reveal More
                      </button>
                    )}
                  </div>

                  {/* Features (if revealed) */}
                  {revealContent.showFeatures && (
                    <div className="mb-6">
                      <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-400" />
                        Key Features
                      </h4>
                      <ul className="space-y-2">
                        {program.features.slice(0, 3).map((feature, featureIndex) => (
                          <li key={featureIndex} className="text-purple-200 text-sm flex items-start gap-2">
                            <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                        {program.features.length > 3 && (
                          <li className="text-purple-400 text-sm">
                            +{program.features.length - 3} more features
                          </li>
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">{program.successRate}%</div>
                      <div className="text-green-200 text-xs">Success Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">{program.participantLimit}</div>
                      <div className="text-blue-200 text-xs">Max Participants</div>
                    </div>
                  </div>

                  {/* Interest Counter */}
                  <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-4 mb-6 border border-blue-400/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-semibold flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Interest Level
                      </span>
                      <span className="text-blue-400 font-bold">{program.currentInterest}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((program.currentInterest / program.participantLimit) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="text-xs text-purple-200 mt-1">
                      {Math.round((program.currentInterest / program.participantLimit) * 100)}% interest level
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {program.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${program.color}/20 text-white border border-purple-400/20`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleExpressInterest(program.id)}
                      disabled={isInterested}
                      className={`flex-1 font-bold py-3 px-6 rounded-xl transition-all duration-300 ${
                        isInterested
                          ? 'bg-green-500/20 text-green-400 border border-green-400/30'
                          : `bg-gradient-to-r ${program.color} hover:scale-105 text-white shadow-lg`
                      }`}
                    >
                      {isInterested ? (
                        <span className="flex items-center justify-center gap-2">
                          <CheckCircle className="w-4 h-4" />
                          Interest Registered
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <Bell className="w-4 h-4" />
                          Express Interest
                        </span>
                      )}
                    </button>
                    <button
                      onClick={() => setSelectedProgram(program)}
                      className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 p-3 rounded-xl transition-all duration-300"
                      title="View details"
                      aria-label="View program details"
                    >
                      <Info className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-purple-800/50 to-pink-800/50 backdrop-blur-xl rounded-3xl p-12 border border-purple-400/20">
            <h3 className="text-3xl font-bold text-white mb-4">
              Don't Miss Out on Exclusive Access
            </h3>
            <p className="text-purple-200 text-lg mb-8 max-w-3xl mx-auto">
              These revolutionary programs have limited spots and high demand. 
              Express your interest now to secure early access and special pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg">
                Get Early Access Notification
              </button>
              <button className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 font-bold py-4 px-8 rounded-xl border border-purple-400/30 transition-all duration-300">
                Schedule Consultation
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default UpcomingPrograms;