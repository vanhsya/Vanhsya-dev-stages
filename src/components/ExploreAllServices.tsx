'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { 
  Brain, 
  Shield, 
  Clock, 
  Globe, 
  FileCheck, 
  Users,
  Zap,
  Target,
  TrendingUp,
  Award,
  ArrowRight,
  Sparkles,
  Rocket,
  Star,
  Gift
} from 'lucide-react';
import Link from 'next/link';

const mainServices = [
  {
    icon: Brain,
    title: 'Work Visa Services',
    description: 'Professional work permits and employment-based immigration solutions for skilled professionals.',
    features: ['Express Entry processing', 'Employer sponsorship', 'Skills assessment'],
    color: 'from-purple-500 to-violet-600',
    bgGlow: 'bg-purple-500/10',
    delay: 0.1,
    href: '/services/work-visa',
    popular: true,
  },
  {
    icon: FileCheck,
    title: 'Study Visa Programs',
    description: 'Student visa applications and educational pathway guidance for international students.',
    features: ['University applications', 'Scholarship assistance', 'Post-study work permits'],
    color: 'from-blue-500 to-indigo-600',
    bgGlow: 'bg-blue-500/10',
    delay: 0.2,
    href: '/services/study-visa',
  },
  {
    icon: Target,
    title: 'Family Reunification',
    description: 'Bring your loved ones together through family sponsorship and reunification programs.',
    features: ['Spouse sponsorship', 'Parent & grandparent program', 'Dependent children'],
    color: 'from-emerald-500 to-teal-600',
    bgGlow: 'bg-emerald-500/10',
    delay: 0.3,
    href: '/services/family-visa',
  },
  {
    icon: Clock,
    title: 'Business Immigration',
    description: 'Investor and entrepreneur visa programs for business expansion and investment opportunities.',
    features: ['Investor programs', 'Start-up visas', 'Self-employed persons'],
    color: 'from-amber-500 to-orange-600',
    bgGlow: 'bg-amber-500/10',
    delay: 0.4,
    href: '/services/business-visa',
  },
  {
    icon: Shield,
    title: 'Permanent Residence',
    description: 'Secure your future with permanent residence status and citizenship pathways.',
    features: ['PR applications', 'Citizenship test prep', 'Settlement services'],
    color: 'from-red-500 to-rose-600',
    bgGlow: 'bg-red-500/10',
    delay: 0.5,
    href: '/services/permanent-residence',
  },
  {
    icon: Sparkles,
    title: 'Coming Soon Services',
    description: 'Exciting new immigration services and innovative solutions launching soon.',
    features: ['AI-powered assessments', 'Virtual reality consultations', 'Blockchain verification'],
    color: 'from-pink-500 to-purple-600',
    bgGlow: 'bg-pink-500/10',
    delay: 0.6,
    href: '#',
    comingSoon: true,
  },
];

export default function ExploreAllServices() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <section 
      ref={containerRef}
      className="relative py-24 lg:py-32 bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 overflow-hidden"
    >
      {/* Animated Background Elements */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-600/3 to-cyan-600/3 rounded-full blur-3xl" />
      </motion.div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      <motion.div 
        style={{ opacity, scale }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        {/* Section Header */}
        <div className="text-center max-w-5xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-cyan-500/15 border border-emerald-500/30 text-emerald-200 font-semibold text-sm mb-8 shadow-lg backdrop-blur-sm"
          >
            <Globe className="w-5 h-5" />
            Comprehensive Services
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-tight tracking-tight"
          >
            Explore All Services
            <span className="block bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent animate-gradient-x">
              Your Immigration Journey
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-neutral-300 leading-relaxed max-w-4xl mx-auto font-light"
          >
            Discover our complete range of immigration services designed to help you achieve your dreams.
            <span className="text-white font-medium"> From work visas to permanent residence</span>, we've got you covered.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
          {mainServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: service.delay,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              whileHover={{ 
                y: -12, 
                scale: 1.03,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
              className="group relative"
            >
              {/* Card Background */}
              <div className="relative h-full bg-gradient-to-br from-neutral-900/90 via-neutral-900/60 to-neutral-900/40 backdrop-blur-xl border border-neutral-800/60 rounded-3xl p-10 overflow-hidden hover:border-neutral-700/80 transition-all duration-500">
                
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute top-6 right-6 z-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 text-yellow-300 font-semibold text-xs">
                      <Star className="w-3 h-3" />
                      Popular
                    </div>
                  </div>
                )}

                {/* Coming Soon Overlay */}
                {service.comingSoon && (
                  <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 rounded-3xl backdrop-blur-sm">
                    <div className="text-center">
                      <motion.div
                        animate={{ 
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }}
                        className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl mb-4 shadow-lg"
                      >
                        <Gift className="w-8 h-8 text-white" />
                      </motion.div>
                      <div className="text-2xl font-bold text-white mb-2">Coming Soon</div>
                      <div className="text-sm text-neutral-300">Innovative Services</div>
                    </div>
                  </div>
                )}
                
                {/* Enhanced Glow Effect */}
                <div className={`absolute inset-0 ${service.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl`} />
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
                
                {/* Animated Border */}
                <div className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} 
                     style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', maskComposite: 'xor' }} />
                
                {/* Enhanced Icon */}
                <div className="relative z-10 mb-8">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-r ${service.color} shadow-2xl group-hover:shadow-3xl group-hover:scale-110 transition-all duration-500`}>
                    <service.icon className="w-10 h-10 text-white" />
                  </div>
                </div>

                {/* Enhanced Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 group-hover:text-emerald-100 transition-colors duration-300 leading-tight">
                    {service.title}
                  </h3>
                  
                  <p className="text-neutral-400 text-lg mb-8 leading-relaxed group-hover:text-neutral-300 transition-colors duration-300 font-light">
                    {service.description}
                  </p>

                  {/* Enhanced Features List */}
                  <ul className="space-y-4">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ 
                          duration: 0.5, 
                          delay: service.delay + 0.1 + (featureIndex * 0.1) 
                        }}
                        className="flex items-center gap-4"
                      >
                        <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${service.color} shadow-lg group-hover:scale-125 transition-transform duration-300`} />
                        <span className="text-base text-neutral-400 group-hover:text-neutral-300 transition-colors duration-300 font-medium">
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Enhanced Hover Arrow */}
                {!service.comingSoon && (
                  <Link href={service.href}>
                    <motion.div
                      initial={{ opacity: 0, x: -10, scale: 0.8 }}
                      whileHover={{ opacity: 1, x: 0, scale: 1 }}
                      className={`absolute bottom-8 right-8 w-12 h-12 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 cursor-pointer`}
                    >
                      <ArrowRight className="w-6 h-6 text-white" />
                    </motion.div>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-neutral-900/80 to-neutral-900/40 backdrop-blur-xl border border-neutral-800/50 rounded-2xl p-12 relative overflow-hidden">
            
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/5 to-cyan-600/5 rounded-2xl" />
            
            {/* Content */}
            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-medium text-sm mb-6">
                <Rocket className="w-4 h-4" />
                Start Your Journey Today
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Begin Your Immigration Journey?
              </h3>
              
              <p className="text-xl text-neutral-300 mb-8 leading-relaxed">
                Get personalized guidance from our immigration experts. 
                Book a consultation or explore our comprehensive service offerings.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/services">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    View All Services
                  </motion.button>
                </Link>
                
                <Link href="/consultation">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-neutral-800/60 backdrop-blur-sm text-white font-semibold rounded-xl border border-neutral-700 hover:border-emerald-500/50 transition-all duration-300"
                  >
                    Book Consultation
                  </motion.button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-8 border-t border-neutral-800/50">
                {[
                  { icon: Users, value: '50K+', label: 'Happy Clients' },
                  { icon: Globe, value: '195+', label: 'Countries' },
                  { icon: Award, value: '99.8%', label: 'Success Rate' },
                  { icon: Clock, value: '60%', label: 'Faster Process' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.0 + (index * 0.1) }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-500/10 rounded-xl mb-3">
                      <stat.icon className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-neutral-500">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}