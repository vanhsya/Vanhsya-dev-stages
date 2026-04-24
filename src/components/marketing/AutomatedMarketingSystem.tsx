import React from 'react';
import { motion } from 'framer-motion';

interface AutomatedMarketingSystemProps {
  className?: string;
}

export default function AutomatedMarketingSystem({ className = '' }: AutomatedMarketingSystemProps) {
  const features = [
    {
      title: 'AI Campaigns',
      description: 'Automated multi-channel campaigns optimized for immigration services',
      icon: '🤖',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      title: 'Lead Scoring',
      description: 'Smart lead prioritization based on engagement and readiness',
      icon: '🏆',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Conversion Analytics',
      description: 'Real-time dashboards to track campaign ROI and conversions',
      icon: '📈',
      color: 'from-emerald-500 to-green-500'
    },
    {
      title: 'CRM Integration',
      description: 'Seamless integration with existing CRM and support tools',
      icon: '🔌',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className={`py-20 bg-gradient-to-br from-indigo-950 via-neutral-950 to-purple-950 ${className}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Automated Marketing System</h2>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto">Scale outreach and conversions with AI-driven automation tailored to immigration services</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 h-full">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-indigo-100">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <button className="bg-white text-indigo-700 font-bold px-8 py-3 rounded-full text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
            Request Demo
          </button>
        </motion.div>
      </div>
    </section>
  );
}

