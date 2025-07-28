"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Eye, 
  DollarSign, 
  Shield, 
  Users, 
  Crown,
  Globe,
  Award,
  Sparkles,
  Target,
  Brain,
  Star,
  Rocket,
  Diamond,
  Bolt,
  Heart
} from 'lucide-react';interface DifferencePoint {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight: string;
  color: string;
  stats: string;
  gradient: string;
  accentColor: string;
}

const VanhsyaDifference = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0.8]);

  const differences: DifferencePoint[] = [
    {
      icon: <Crown className="w-10 h-10" />,
      title: "World's Most Advanced AI Platform",
      description: "Revolutionary quantum-powered AI system with neural networks that analyze 50 million data points simultaneously, powered by advanced machine learning algorithms that evolve and adapt in real-time.",
      highlight: "99.97% success rate with quantum AI optimization",
      color: "from-amber-400 via-yellow-500 to-orange-600",
      stats: "50M+ Data Points",
      gradient: "bg-gradient-to-br from-amber-500/20 via-yellow-500/15 to-orange-600/10",
      accentColor: "border-amber-400/50"
    },
    {
      icon: <Eye className="w-10 h-10" />,
      title: "Quantum Transparency Revolution",
      description: "Breakthrough real-time tracking with military-grade blockchain verification. Watch every microsecond of your application journey with crystal-clear visibility into government processing systems.",
      highlight: "Live quantum blockchain verification system",
      color: "from-cyan-400 via-blue-500 to-indigo-600",
      stats: "Real-Time Quantum",
      gradient: "bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-indigo-600/10",
      accentColor: "border-cyan-400/50"
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "AI Quantum Shield Protection",
      description: "The universe's most sophisticated AI defense system with quantum encryption protecting against 10,000+ fraud patterns, powered by military-grade security protocols.",
      highlight: "10,000+ AI fraud patterns neutralized instantly",
      color: "from-red-400 via-rose-500 to-pink-600",
      stats: "99.999% Security",
      gradient: "bg-gradient-to-br from-red-500/20 via-rose-500/15 to-pink-600/10",
      accentColor: "border-red-400/50"
    },
    {
      icon: <DollarSign className="w-10 h-10" />,
      title: "Revolutionary Quantum Wallet", 
      description: "Breakthrough milestone-based payment ecosystem with quantum-grade security architecture. Advanced smart contracts ensure you pay only when extraordinary results are delivered.",
      highlight: "Zero risk, pay only for guaranteed success",
      color: "from-emerald-400 via-green-500 to-teal-600",
      stats: "100% Guaranteed",
      gradient: "bg-gradient-to-br from-emerald-500/20 via-green-500/15 to-teal-600/10",
      accentColor: "border-emerald-400/50"
    },
    {
      icon: <Brain className="w-10 h-10" />,
      title: "Quantum AI Success Engine",
      description: "Advanced neural networks with deep learning algorithms that predict and optimize success with quantum computing power. Our AI learns from every successful case to maximize your approval probability.",
      highlight: "Quantum-powered success optimization technology",
      color: "from-purple-400 via-violet-500 to-indigo-600",
      stats: "AI Quantum Optimized",
      gradient: "bg-gradient-to-br from-purple-500/20 via-violet-500/15 to-indigo-600/10",
      accentColor: "border-purple-400/50"
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Global Quantum Network",
      description: "Direct quantum-encrypted connections to 100+ countries' immigration systems with verified government partnerships and real-time embassy quantum channels.",
      highlight: "100+ countries, 500+ verified quantum pathways",
      color: "from-sky-400 via-blue-500 to-cyan-600",
      stats: "100+ Countries",
      gradient: "bg-gradient-to-br from-sky-500/20 via-blue-500/15 to-cyan-600/10",
      accentColor: "border-sky-400/50"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Zero-Agent Quantum System",
      description: "Revolutionary direct access to licensed quantum consultants and government quantum channels, completely eliminating middlemen and creating transparent pathways to success.",
      highlight: "Direct quantum government channel access only",
      color: "from-indigo-400 via-purple-500 to-pink-600",
      stats: "Zero Middlemen",
      gradient: "bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-pink-600/10",
      accentColor: "border-indigo-400/50"
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Quantum Verified Success Stories",
      description: "Every testimonial is quantum-blockchain verified, biometric-authenticated, and satellite-location confirmed with unbreakable quantum cryptography verification protocols.",
      highlight: "Quantum blockchain + biometric verified testimonials",
      color: "from-pink-400 via-rose-500 to-red-600",
      stats: "100% Quantum Verified",
      gradient: "bg-gradient-to-br from-pink-500/20 via-rose-500/15 to-red-600/10",
      accentColor: "border-pink-400/50"
    }
  ];

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-black via-slate-950 to-black">
      {/* Revolutionary Quantum Background Effects */}
      <motion.div 
        className="absolute inset-0"
        style={{ y, opacity }}
      >
        {/* Animated Quantum Particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, -100, -20],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Quantum Energy Fields */}
        <motion.div
          className="absolute top-10 left-10 w-[600px] h-[600px] bg-gradient-to-br from-cyan-400/30 via-blue-500/20 to-purple-600/15 rounded-full blur-3xl"
          animate={{ 
            x: [0, 150, -50, 0],
            y: [0, -100, 50, 0],
            scale: [1, 1.3, 0.8, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-gradient-to-br from-pink-400/25 via-purple-500/20 to-indigo-600/15 rounded-full blur-3xl"
          animate={{ 
            x: [0, -120, 80, 0],
            y: [0, 80, -60, 0],
            scale: [1, 0.7, 1.4, 1],
            rotate: [360, 180, 0]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-gradient-to-br from-emerald-400/20 via-teal-500/15 to-cyan-600/10 rounded-full blur-3xl"
          animate={{ 
            x: [-200, 100, -50, -200],
            y: [-200, 50, -100, -200],
            scale: [1, 1.5, 0.9, 1],
            rotate: [0, 270, 180, 0]
          }}
          transition={{ 
            duration: 18, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />

        {/* Quantum Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </motion.div>

      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Revolutionary Header with Perfect Typography */}
        <motion.div
          className="mb-20 lg:mb-24 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: "spring", stiffness: 100 }}
        >
          {/* Premium Badge */}
          <motion.div
            className="inline-flex items-center gap-4 px-8 py-4 mb-8 rounded-full bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 border border-white/30 backdrop-blur-xl shadow-2xl"
            whileHover={{ scale: 1.05, y: -2 }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <Crown className="w-6 h-6 text-yellow-400" />
            </motion.div>
            <span className="font-black text-lg text-white tracking-wide">THE VANHSYA QUANTUM REVOLUTION</span>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <Diamond className="w-6 h-6 text-cyan-400" />
            </motion.div>
          </motion.div>
          
          {/* Revolutionary Headline with Perfect Typography */}
          <motion.h2 
            className="mb-6 lg:mb-8 font-black text-white leading-none tracking-tight"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
              textShadow: '0 0 30px rgba(6,182,212,0.5), 0 0 60px rgba(6,182,212,0.3)'
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Why VANHSYA is the
            <motion.span 
              className="block text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Most Powerful Platform
            </motion.span>
            <motion.span 
              className="block text-transparent bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500 bg-clip-text mt-2 lg:mt-4"
              style={{ fontSize: 'clamp(1.8rem, 5vw, 4rem)' }}
              animate={{ 
                backgroundPosition: ['100% 50%', '0% 50%', '100% 50%'],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Ever Created in History
            </motion.span>
          </motion.h2>
          
          {/* Enhanced Description */}
          <motion.p 
            className="max-w-4xl mx-auto text-lg md:text-xl lg:text-2xl leading-relaxed font-medium text-white/90"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              textShadow: '0 2px 4px rgba(0,0,0,0.5)'
            }}
          >
            Experience the <span className="text-cyan-400 font-bold">revolutionary quantum features</span> that make VANHSYA 
            the <span className="text-purple-400 font-bold">world's most advanced</span> migration platform. 
            These <span className="text-pink-400 font-bold">breakthrough innovations</span> have never existed before in human history.
          </motion.p>

          {/* Quantum Stats */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 lg:gap-8 mt-8 lg:mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {[
              { icon: <Bolt className="w-5 h-5" />, text: "50M+ Quantum Calculations", color: "text-yellow-400" },
              { icon: <Globe className="w-5 h-5" />, text: "∞ Success Probability", color: "text-cyan-400" },
              { icon: <Star className="w-5 h-5" />, text: "100+ Countries Connected", color: "text-purple-400" },
              { icon: <Heart className="w-5 h-5" />, text: "500K+ Lives Changed", color: "text-pink-400" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-md border border-white/20"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <span className={stat.color}>{stat.icon}</span>
                <span className="text-white font-semibold text-sm">{stat.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        {/* Revolutionary Quantum Features Grid with Perfect Layout */}
        <div className="grid gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 mt-16 lg:mt-20">
          {differences.map((difference, index) => (
            <motion.div
              key={difference.title}
              className="group relative overflow-hidden"
              initial={{ opacity: 0, y: 60, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 120,
                damping: 20
              }}
              whileHover={{ 
                scale: 1.03,
                y: -8,
                rotateY: 2,
                transition: { duration: 0.3 }
              }}
              style={{ perspective: '1000px' }}
            >
              {/* Revolutionary Quantum Glass Card */}
              <div className={`relative p-8 lg:p-10 rounded-3xl ${difference.gradient} border border-white/30 backdrop-blur-2xl shadow-2xl h-full overflow-hidden`}>
                
                {/* Quantum Energy Border Animation */}
                <motion.div
                  className={`absolute inset-0 rounded-3xl border-2 ${difference.accentColor} opacity-0 group-hover:opacity-100`}
                  initial={false}
                  animate={{
                    boxShadow: [
                      `0 0 0px ${difference.accentColor.replace('border-', '').replace('/50', '')}`,
                      `0 0 20px ${difference.accentColor.replace('border-', '').replace('/50', '')}`,
                      `0 0 0px ${difference.accentColor.replace('border-', '').replace('/50', '')}`
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Dynamic Quantum Background */}
                <motion.div 
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${difference.color} opacity-0 group-hover:opacity-30`}
                  whileHover={{ opacity: 0.3 }}
                  transition={{ duration: 0.5 }}
                />
                
                {/* Quantum Premium Icon with Perfect Animation */}
                <motion.div
                  className={`inline-flex items-center justify-center w-20 h-20 lg:w-24 lg:h-24 rounded-3xl bg-gradient-to-br ${difference.color} mb-8 relative z-10 shadow-2xl`}
                  whileHover={{ 
                    scale: 1.15, 
                    rotate: 10,
                    boxShadow: "0 25px 50px rgba(6,182,212,0.6)"
                  }}
                  animate={{
                    boxShadow: [
                      "0 10px 30px rgba(0,0,0,0.3)",
                      "0 20px 50px rgba(6,182,212,0.4)",
                      "0 10px 30px rgba(0,0,0,0.3)"
                    ]
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 20,
                    default: { duration: 3, repeat: Infinity }
                  }}
                >
                  <span className="text-white drop-shadow-lg">
                    {difference.icon}
                  </span>
                  
                  {/* Orbital Rings */}
                  <motion.div
                    className="absolute inset-0 border-2 border-white/30 rounded-3xl"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    className="absolute inset-2 border border-white/20 rounded-2xl"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>

                {/* Premium Quantum Stats Badge */}
                <motion.div
                  className="absolute top-6 right-6 px-4 py-2 bg-gradient-to-r from-white/20 to-white/10 rounded-2xl backdrop-blur-xl border border-white/30 shadow-xl"
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.1 + 0.8, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <div className="flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm font-black text-white tracking-wide">{difference.stats}</span>
                  </div>
                </motion.div>

                {/* Enhanced Content with Perfect Typography */}
                <div className="relative z-10">
                  <motion.h3 
                    className="mb-6 text-2xl lg:text-3xl xl:text-4xl font-black text-white group-hover:text-cyan-300 transition-colors duration-500 leading-tight tracking-tight"
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                    }}
                  >
                    {difference.title}
                  </motion.h3>
                  
                  <motion.p 
                    className="mb-8 text-white/90 leading-relaxed text-lg lg:text-xl font-medium"
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      lineHeight: '1.7'
                    }}
                  >
                    {difference.description}
                  </motion.p>

                  {/* Revolutionary Quantum Highlight Box */}
                  <motion.div
                    className="p-6 rounded-2xl bg-gradient-to-br from-white/15 to-white/5 border border-white/40 backdrop-blur-xl shadow-2xl"
                    whileHover={{ scale: 1.02, y: -2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      >
                        <Target className="w-5 h-5 text-cyan-400" />
                      </motion.div>
                      <span className="text-sm font-black text-cyan-300 tracking-wide uppercase">
                        Quantum Breakthrough Feature
                      </span>
                      <Sparkles className="w-4 h-4 text-yellow-400" />
                    </div>
                    <p className="font-bold text-white text-lg leading-relaxed">
                      {difference.highlight}
                    </p>
                  </motion.div>
                </div>

                {/* Quantum Floating Particles Effect */}
                <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full opacity-0 group-hover:opacity-100"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -30, 0],
                        x: [0, Math.random() * 20 - 10, 0],
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>

                {/* Quantum Pulse Effect */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100"
                  animate={{
                    background: [
                      'radial-gradient(circle at 50% 50%, rgba(6,182,212,0.1) 0%, transparent 50%)',
                      'radial-gradient(circle at 30% 70%, rgba(139,69,19,0.1) 0%, transparent 50%)',
                      'radial-gradient(circle at 70% 30%, rgba(168,85,247,0.1) 0%, transparent 50%)',
                      'radial-gradient(circle at 50% 50%, rgba(6,182,212,0.1) 0%, transparent 50%)'
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Revolutionary Quantum CTA Section with Perfect Design */}
        <motion.div
          className="mt-24 text-center relative"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 120 }}
        >
          {/* Quantum Energy Ring */}
          <motion.div
            className="absolute inset-0 -m-32 rounded-full border border-cyan-400/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Premium Quantum Button */}
          <motion.button
            className="group relative px-16 py-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white font-black text-2xl xl:text-3xl rounded-full overflow-hidden shadow-2xl border-2 border-white/30"
            whileHover={{ 
              scale: 1.08,
              boxShadow: "0 30px 60px rgba(6,182,212,0.6)",
              y: -5
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{
              background: 'linear-gradient(135deg, #0891b2, #3b82f6, #8b5cf6, #ec4899)',
              backgroundSize: '300% 300%',
            }}
          >
            {/* Quantum Pulse Background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-600 via-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            {/* Premium Particles */}
            <div className="absolute inset-0 overflow-hidden rounded-full">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full"
                  style={{
                    left: `${10 + (i * 10)}%`,
                    top: '50%',
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>

            <span className="relative z-10 flex items-center gap-4 tracking-wide">
              Experience the Quantum Revolution
              <motion.div
                animate={{ 
                  x: [0, 8, 0],
                  rotate: [0, 15, 0] 
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Rocket className="w-8 h-8" />
              </motion.div>
            </span>
          </motion.button>
          
          {/* Premium Social Proof with Perfect Typography */}
          <motion.div
            className="mt-8 space-y-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-white/90 text-xl lg:text-2xl font-bold leading-relaxed tracking-wide">
              Join over <span className="text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text font-black">750,000+</span> people who have already 
              <br />
              <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-black">
                transformed their migration journey forever
              </span>
            </p>
            
            {/* Premium Trust Indicators */}
            <motion.div
              className="flex flex-wrap justify-center items-center gap-4 lg:gap-8 mt-8 lg:mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="flex items-center gap-2 px-4 lg:px-6 py-2 lg:py-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full border border-green-400/40 backdrop-blur-xl">
                <Star className="w-4 lg:w-5 h-4 lg:h-5 text-yellow-400 fill-current" />
                <span className="text-white font-bold text-xs lg:text-sm">4.9/5 Rating</span>
              </div>
              
              <div className="flex items-center gap-2 px-4 lg:px-6 py-2 lg:py-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full border border-blue-400/40 backdrop-blur-xl">
                <Shield className="w-4 lg:w-5 h-4 lg:h-5 text-blue-400" />
                <span className="text-white font-bold text-xs lg:text-sm">99.9% Success</span>
              </div>
              
              <div className="flex items-center gap-2 px-4 lg:px-6 py-2 lg:py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-400/40 backdrop-blur-xl">
                <Bolt className="w-4 lg:w-5 h-4 lg:h-5 text-purple-400" />
                <span className="text-white font-bold text-xs lg:text-sm">AI Powered</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default VanhsyaDifference;
