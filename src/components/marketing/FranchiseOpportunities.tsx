import React from 'react';
import { motion } from 'framer-motion';

interface FranchiseOpportunitiesProps {
  className?: string;
}

export default function FranchiseOpportunities({ className = '' }: FranchiseOpportunitiesProps) {
  const opportunities = [
    {
      title: 'City Franchise',
      description: 'Operate a full-service immigration center in major metropolitan areas',
      icon: '🏙️',
      highlights: ['High footfall', 'Premium clientele', 'End-to-end services'],
      color: 'from-emerald-500 to-green-500'
    },
    {
      title: 'Regional Partner',
      description: 'Serve regional communities with tailored immigration solutions',
      icon: '🌄',
      highlights: ['Community focus', 'Flexible operations', 'Low overhead'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Micro Outlet',
      description: 'Compact kiosk with AI-enabled services and document support',
      icon: '🧩',
      highlights: ['Quick setup', 'AI-first', 'Lean team'],
      color: 'from-purple-500 to-violet-500'
    }
  ];

  return (
    <section className={`py-20 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 ${className}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Franchise Opportunities</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">Partner with Vanhsya to bring world-class immigration services to your city</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {opportunities.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-300 mb-4">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.highlights.map((h, i) => (
                    <span key={i} className="text-xs bg-white/10 text-white px-3 py-1 rounded-full border border-white/10">
                      {h}
                    </span>
                  ))}
                </div>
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
          <button className="bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold px-8 py-3 rounded-full hover:from-emerald-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105">
            Become a Partner
          </button>
        </motion.div>
      </div>
    </section>
  );
}

