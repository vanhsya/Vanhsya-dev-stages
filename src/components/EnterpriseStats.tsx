import React from 'react';
import { motion } from 'framer-motion';

interface EnterpriseStatsProps {
  className?: string;
}

export default function EnterpriseStats({ className = '' }: EnterpriseStatsProps) {
  const stats = [
    {
      number: "50,000+",
      label: "Applications Processed",
      description: "Successfully managed immigration applications"
    },
    {
      number: "95%",
      label: "Success Rate",
      description: "Industry-leading application approval rate"
    },
    {
      number: "24/7",
      label: "Support Available",
      description: "Round-the-clock customer assistance"
    },
    {
      number: "4",
      label: "Countries Supported",
      description: "Australia, Canada, Germany, New Zealand"
    }
  ];

  return (
    <section className={`py-20 bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 ${className}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Proven Results
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Trusted by thousands of organizations worldwide for their immigration needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-blue-100 mb-2">
                  {stat.label}
                </div>
                <div className="text-sm text-blue-200">
                  {stat.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}