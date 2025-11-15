'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Rocket, Globe, Users, Bell, CheckCircle } from 'lucide-react';
import { logger } from '@/lib/services/logger';

interface Innovation {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'AI' | 'Blockchain' | 'VR' | 'IoT';
  estimatedLaunch: string;
  priority: 'high' | 'medium' | 'low';
}

const innovations: Innovation[] = [
  {
    id: '1',
    title: 'AI-Powered Visa Prediction',
    description: 'Advanced machine learning algorithms that predict visa approval chances with 95% accuracy',
    icon: <Sparkles className="w-6 h-6" />,
    category: 'AI',
    estimatedLaunch: 'Q2 2024',
    priority: 'high'
  },
  {
    id: '2',
    title: 'Blockchain Document Verification',
    description: 'Immutable document storage and verification system using Web3 technology',
    icon: <Globe className="w-6 h-6" />,
    category: 'Blockchain',
    estimatedLaunch: 'Q3 2024',
    priority: 'high'
  },
  {
    id: '3',
    title: 'Virtual Reality Embassy Tours',
    description: 'Experience embassy visits and interviews in immersive VR environments',
    icon: <Rocket className="w-6 h-6" />,
    category: 'VR',
    estimatedLaunch: 'Q4 2024',
    priority: 'medium'
  },
  {
    id: '4',
    title: 'Smart Immigration Tracking',
    description: 'IoT-enabled real-time tracking of application status and document processing',
    icon: <Users className="w-6 h-6" />,
    category: 'IoT',
    estimatedLaunch: 'Q1 2025',
    priority: 'medium'
  }
];

export default function ComingSoonSection() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      // Simulate API call for newsletter subscription
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Store subscription in localStorage
      localStorage.setItem('newsletter_subscription', JSON.stringify({
        email,
        subscribedAt: new Date().toISOString(),
        categories: ['innovation', 'coming-soon']
      }));
      
      setIsSubscribed(true);
      setEmail('');
    } catch (error) {
      logger.error('Subscription failed', { error: error as Error });
      alert('Subscription failed. Please try again.');
    }
  };

  const handleLearnMore = (innovationId: string) => {
    // Navigate to detailed innovation page or show modal
    window.location.href = `/innovations/${innovationId}`;
  };

  const filteredInnovations = selectedCategory === 'all' 
    ? innovations 
    : innovations.filter(innovation => innovation.category === selectedCategory);

  const categories = ['all', 'AI', 'Blockchain', 'VR', 'IoT'];

  return (
    <section className="py-20 bg-gradient-to-br from-neutral-950 via-neutral-900 to-purple-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-purple-500/30">
            <Sparkles className="w-4 h-4" />
            Innovation Pipeline
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Coming Soon: The Future of
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              {' '}Immigration
            </span>
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
            Revolutionary technologies that will transform how people navigate immigration processes worldwide
          </p>
        </motion.header>

        {/* Category Filter */}
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-neutral-800/50 text-neutral-300 hover:bg-neutral-700/50 border border-neutral-700/50'
              }`}
            >
              {category === 'all' ? 'All Innovations' : category}
            </button>
          ))}
        </motion.nav>

        {/* Innovations Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {filteredInnovations.map((innovation, index) => (
            <motion.article
              key={innovation.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 backdrop-blur-xl rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-neutral-800/60 hover:border-neutral-700/60"
            >
              <header className="flex items-start justify-between mb-6">
                <span className={`p-3 rounded-xl ${
                  innovation.priority === 'high' 
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                    : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                }`}>
                  {innovation.icon}
                </span>
                <aside className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    innovation.category === 'AI' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' :
                    innovation.category === 'Blockchain' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                    innovation.category === 'VR' ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' :
                    'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  }`}>
                    {innovation.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    innovation.priority === 'high' 
                      ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                      : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                  }`}>
                    {innovation.priority} priority
                  </span>
                </aside>
              </header>
              
              <h3 className="text-xl font-bold text-white mb-3">
                {innovation.title}
              </h3>
              <p className="text-neutral-300 mb-4">
                {innovation.description}
              </p>
              <footer className="flex items-center justify-between">
                <time className="text-sm text-neutral-400">
                  Expected: {innovation.estimatedLaunch}
                </time>
                <button 
                  onClick={() => handleLearnMore(innovation.id)}
                  className="text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors duration-200 hover:underline"
                >
                  Learn More →
                </button>
              </footer>
            </motion.article>
          ))}
        </section>

        {/* Newsletter Signup */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-xl rounded-3xl p-8 md:p-12 text-center text-white border border-purple-500/30"
        >
          <Bell className="w-12 h-12 mx-auto mb-6 text-purple-400" />
          <h3 className="text-3xl font-bold mb-4">
            Be the First to Know
          </h3>
          <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
            Get exclusive early access to our revolutionary immigration technologies and be part of the future
          </p>
          
          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl bg-neutral-800/50 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 border border-neutral-700/50"
                required
              />
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Notify Me
              </button>
            </form>
          ) : (
            <output className="flex items-center justify-center gap-3 text-green-400">
              <CheckCircle className="w-6 h-6" />
              <span className="text-lg font-medium">
                Thank you! You'll be notified about our latest innovations.
              </span>
            </output>
          )}
        </motion.aside>
      </main>
    </section>
  );
}
