'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import CrystalField from './CrystalField';
import CrystalGeometry from './CrystalGeometry';
import { Sparkles, Zap, Crown, Diamond } from 'lucide-react';

interface CrystalHeroProps {
  className?: string;
}

const CrystalHero: React.FC<CrystalHeroProps> = ({ className = '' }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100
        });
      }
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove);
      return () => hero.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <motion.div
      ref={heroRef}
      className={`relative min-h-screen overflow-hidden ${className}`}
      style={{ y, opacity }}
    >
      {/* Crystal Field Background */}
      <div className="absolute inset-0 z-0">
        <CrystalField density="high" interactive={true} />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-transparent to-amber-900/30 z-10" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-purple-950/20 to-neutral-950/60 z-10" />

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-6 text-center">
          {/* Floating Crystal Decorations */}
          <div className="absolute top-20 left-10 z-30">
            <motion.div
              animate={{ 
                rotate: [0, 360],
                y: [0, -20, 0]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <CrystalGeometry size="large" variant="icosahedron" color="purple" />
            </motion.div>
          </div>

          <div className="absolute top-32 right-16 z-30">
            <motion.div
              animate={{ 
                rotate: [360, 0],
                y: [0, 15, 0]
              }}
              transition={{ 
                rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <CrystalGeometry size="medium" variant="octahedron" color="gold" />
            </motion.div>
          </div>

          <div className="absolute bottom-32 left-20 z-30">
            <motion.div
              animate={{ 
                rotate: [0, -360],
                y: [0, -10, 0]
              }}
              transition={{ 
                rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <CrystalGeometry size="medium" variant="pyramid" color="mixed" />
            </motion.div>
          </div>

          <div className="absolute bottom-20 right-12 z-30">
            <motion.div
              animate={{ 
                rotate: [180, -180],
                y: [0, 25, 0]
              }}
              transition={{ 
                rotate: { duration: 18, repeat: Infinity, ease: "linear" },
                y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <CrystalGeometry size="large" variant="cube" color="purple" />
            </motion.div>
          </div>

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="max-w-4xl mx-auto space-y-8"
          >
            {/* Title with Crystal Effects */}
            <div className="relative">
              <motion.h1 
                className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-amber-300 to-purple-600 bg-clip-text text-transparent leading-tight"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.8 }}
              >
                Crystal
                <br />
                <span className="relative inline-block">
                  Dimensions
                  <motion.div
                    className="absolute -top-4 -right-4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-8 h-8 text-amber-400" />
                  </motion.div>
                </span>
              </motion.h1>
              
              {/* Glow effect behind title */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-amber-400/20 to-purple-600/20 blur-3xl -z-10" />
            </div>

            {/* Subtitle */}
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              Experience the future of digital interaction through 
              <span className="text-purple-400 font-semibold"> crystalline geometry</span> and 
              <span className="text-amber-400 font-semibold"> infinite possibilities</span>
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.5 }}
            >
              <motion.button
                className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 
                  rounded-2xl text-white font-semibold text-lg shadow-2xl overflow-hidden
                  hover:from-purple-500 hover:to-purple-600 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Crown className="w-5 h-5" />
                  Explore Crystals
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-purple-600/20 
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>

              <motion.button
                className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 
                  rounded-2xl text-white font-semibold text-lg shadow-2xl overflow-hidden
                  hover:from-amber-400 hover:to-orange-500 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Diamond className="w-5 h-5" />
                  Create Magic
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-300/20 to-orange-400/20 
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </motion.div>

            {/* Stats Section */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.8 }}
            >
              {[
                { icon: Zap, label: 'Energy Crystals', value: '∞', color: 'text-purple-400' },
                { icon: Diamond, label: 'Dimensions', value: '3D+', color: 'text-amber-400' },
                { icon: Sparkles, label: 'Magic Points', value: '999+', color: 'text-cyan-400' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center group cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 2 + index * 0.2 }}
                >
                  <div className="relative inline-block mb-4">
                    <div className="p-4 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl 
                      backdrop-blur-sm border border-white/20 group-hover:border-white/40 
                      transition-all duration-300">
                      <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                    <div className="absolute inset-0 bg-gradient-radial from-purple-400/20 via-transparent 
                      to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Mouse Glow */}
      <motion.div
        className="absolute w-96 h-96 bg-gradient-radial from-purple-500/10 via-amber-400/5 to-transparent 
          rounded-full pointer-events-none z-15"
        style={{
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
          transform: 'translate(-50%, -50%)'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div 
            className="w-1 h-3 bg-gradient-to-b from-purple-400 to-amber-400 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CrystalHero;