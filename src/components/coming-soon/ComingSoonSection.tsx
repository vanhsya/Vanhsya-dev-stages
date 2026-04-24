import React from 'react';
import { motion } from 'framer-motion';

interface ComingSoonSectionProps {
  className?: string;
}

export default function ComingSoonSection({ className = '' }: ComingSoonSectionProps) {
  const comingSoonItems = [
    {
      title: "AI-Powered Document Scanner",
      description: "Automatically scan and validate your immigration documents with advanced AI technology",
      eta: "Q1 2025",
      icon: "📄"
    },
    {
      title: "Mobile App Launch",
      description: "Access all Vanhsya services on the go with our upcoming mobile application",
      eta: "Q2 2025",
      icon: "📱"
    },
    {
      title: "Premium Consultation Marketplace",
      description: "Connect with certified immigration experts from around the world",
      eta: "Q2 2025",
      icon: "🌐"
    },
    {
      title: "Blockchain Document Verification",
      description: "Secure, tamper-proof document verification using blockchain technology",
      eta: "Q3 2025",
      icon: "🔗"
    }
  ];

  return (
    <section className={`py-20 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 ${className}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Coming Soon
          </h2>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Exciting new features and services coming to enhance your immigration journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {comingSoonItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 hover:scale-105 transition-all duration-300 h-full">
                <div className="flex items-start space-x-4">
                  <div className="text-3xl mb-4">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                        {item.eta}
                      </span>
                    </div>
                    <p className="text-purple-100 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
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
          <p className="text-lg text-purple-200 mb-6">
            Stay updated with our latest developments
          </p>
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-8 py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105">
            Get Notified
          </button>
        </motion.div>
      </div>
    </section>
  );
}