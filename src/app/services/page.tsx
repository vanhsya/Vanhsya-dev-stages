'use client';

import React, { useState, useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { 
  MapPin, 
  Users, 
  TrendingUp, 
  Award, 
  ArrowRight,
  CheckCircle,
  Globe,
  Zap,
  Shield,
  MessageSquare,
  Calculator,
  Search,
  Filter
} from 'lucide-react';
import BackNavigation from '@/components/BackNavigation';
import { FixedHomeButton } from '@/components/ui/HomeButton';

const serviceCategories = [
  {
    id: 'all',
    label: 'All Services',
    count: 25
  },
  {
    id: 'work',
    label: 'Work Visas',
    count: 8
  },
  {
    id: 'study',
    label: 'Study Visas',
    count: 6
  },
  {
    id: 'family',
    label: 'Family Visas',
    count: 5
  },
  {
    id: 'business',
    label: 'Business Visas',
    count: 6
  }
];

const services = [
  {
    id: 1,
    category: 'work',
    title: 'Express Entry Program',
    description: 'Fast-track your Canadian immigration through the federal Express Entry system with AI-powered profile optimization.',
    countries: ['Canada'],
    processingTime: '6-8 months',
    successRate: 98.7,
    price: 'From $2,499',
    features: [
      'Comprehensive Ranking System (CRS) optimization',
      'Province nomination strategy',
      'Document preparation and review',
      'Post-landing settlement support'
    ],
    icon: Zap,
    color: 'from-emerald-500 to-green-600',
    bgGlow: 'bg-emerald-500/10',
    popular: true
  },
  {
    id: 2,
    category: 'work',
    title: 'Provincial Nominee Program',
    description: 'Leverage provincial nominations to enhance your immigration prospects with targeted regional strategies.',
    countries: ['Canada'],
    processingTime: '12-18 months',
    successRate: 96.5,
    price: 'From $3,299',
    features: [
      'Province-specific application strategy',
      'Labor market impact assessment',
      'Employer liaison services',
      'Regional settlement guidance'
    ],
    icon: Globe,
    color: 'from-blue-500 to-cyan-600',
    bgGlow: 'bg-blue-500/10'
  },
  {
    id: 3,
    category: 'work',
    title: 'Skilled Worker Visa',
    description: 'Secure work authorization in your target country with expert guidance on skills assessment and documentation.',
    countries: ['Australia', 'UK', 'Germany'],
    processingTime: '8-12 months',
    successRate: 94.2,
    price: 'From $2,799',
    features: [
      'Skills assessment coordination',
      'Points calculation optimization',
      'Occupation list guidance',
      'Job market insights'
    ],
    icon: Award,
    color: 'from-purple-500 to-violet-600',
    bgGlow: 'bg-purple-500/10'
  },
  {
    id: 4,
    category: 'study',
    title: 'Student Visa Program',
    description: 'Pursue your educational dreams abroad with comprehensive student visa support and academic guidance.',
    countries: ['Canada', 'Australia', 'UK', 'USA'],
    processingTime: '4-8 weeks',
    successRate: 97.8,
    price: 'From $1,899',
    features: [
      'University selection guidance',
      'Statement of purpose review',
      'Financial documentation support',
      'Post-graduation work permit advice'
    ],
    icon: Shield,
    color: 'from-amber-500 to-orange-600',
    bgGlow: 'bg-amber-500/10'
  },
  {
    id: 5,
    category: 'family',
    title: 'Family Sponsorship',
    description: 'Reunite with your loved ones through family sponsorship programs with expert relationship documentation.',
    countries: ['Canada', 'Australia', 'UK'],
    processingTime: '8-14 months',
    successRate: 99.1,
    price: 'From $2,199',
    features: [
      'Relationship evidence compilation',
      'Sponsorship eligibility assessment',
      'Financial requirement planning',
      'Interview preparation'
    ],
    icon: Users,
    color: 'from-rose-500 to-pink-600',
    bgGlow: 'bg-rose-500/10'
  },
  {
    id: 6,
    category: 'business',
    title: 'Investor & Entrepreneur Visa',
    description: 'Launch your business venture abroad with specialized investor and entrepreneur visa programs.',
    countries: ['Canada', 'Australia', 'UK', 'USA'],
    processingTime: '12-24 months',
    successRate: 89.3,
    price: 'From $4,999',
    features: [
      'Business plan development',
      'Investment requirement guidance',
      'Due diligence support',
      'Business establishment assistance'
    ],
    icon: TrendingUp,
    color: 'from-indigo-500 to-blue-600',
    bgGlow: 'bg-indigo-500/10'
  }
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const filteredServices = services.filter(service => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 pt-24"
    >
      <BackNavigation currentPage="Services" />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 opacity-30"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20" />
        </motion.div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Globe className="w-4 h-4" />
              Professional Immigration Services
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Your Gateway to
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Global Opportunities</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Expert immigration services powered by AI technology. From visa applications to settlement support, 
              we guide you through every step of your international journey.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Explore Services
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-500 hover:text-blue-600 transition-all duration-300"
              >
                Free Consultation
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "25K+", label: "Successful Cases" },
                { number: "50+", label: "Countries Served" },
                { number: "98.5%", label: "Success Rate" },
                { number: "15+", label: "Years Experience" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          {/* Search and Filter */}
          <div className="flex flex-col lg:flex-row gap-6 mb-12">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2">
              {serviceCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category.label} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group ${service.bgGlow}`}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-6 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}

                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Countries:</span>
                    <span className="font-medium text-gray-900">{service.countries.join(', ')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Processing Time:</span>
                    <span className="font-medium text-gray-900">{service.processingTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Success Rate:</span>
                    <span className="font-medium text-green-600">{service.successRate}%</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{service.price}</div>
                    <div className="text-sm text-gray-500">Starting price</div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`bg-gradient-to-r ${service.color} text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2`}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get personalized guidance from our immigration experts. Book your free consultation today.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Book Free Consultation
            </motion.button>
          </motion.div>
        </div>
      </section>
      <FixedHomeButton />
    </div>
  );
}