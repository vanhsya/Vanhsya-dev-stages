import React from 'react';
import { motion } from 'framer-motion';

interface EnterpriseFeaturesProps {
  className?: string;
}

export default function EnterpriseFeatures({ className = '' }: EnterpriseFeaturesProps) {
  const features = [
    {
      title: "AI-Powered Immigration Assessment",
      description: "Advanced AI algorithms analyze your profile and provide personalized immigration pathway recommendations with 95% accuracy.",
      icon: "🤖",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Real-Time Application Tracking",
      description: "Monitor your application status in real-time with automated updates and notifications throughout the entire process.",
      icon: "📊",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Document Management System",
      description: "Secure cloud-based document storage with AI-powered organization and automated compliance checking.",
      icon: "📁",
      color: "from-purple-500 to-violet-500"
    },
    {
      title: "Expert Consultation Network",
      description: "Connect with certified immigration consultants and legal experts for personalized guidance and support.",
      icon: "👥",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Multi-Country Support",
      description: "Comprehensive immigration support for Australia, Canada, Germany, and New Zealand with country-specific expertise.",
      icon: "🌍",
      color: "from-indigo-500 to-blue-500"
    },
    {
      title: "Compliance Automation",
      description: "Automated compliance checking ensures all documents meet current immigration requirements and regulations.",
      icon: "✅",
      color: "from-teal-500 to-green-500"
    }
  ];

  return (
    <section className={`py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 ${className}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Enterprise-Grade Features
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Powerful tools and capabilities designed for organizations managing multiple immigration cases
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-slate-600 transition-all duration-300 h-full">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}