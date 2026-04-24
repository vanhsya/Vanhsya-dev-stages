import React from 'react';
import { motion } from 'framer-motion';

interface CommunityFeaturesProps {
  className?: string;
}

export default function CommunityFeatures({ className = '' }: CommunityFeaturesProps) {
  const features = [
    {
      title: "Discussion Forums",
      description: "Connect with other immigrants, share experiences, and get advice from people who have gone through the process",
      icon: "💬",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Expert Q&A Sessions",
      description: "Weekly live sessions with immigration experts where you can ask questions and get professional advice",
      icon: "🎓",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Success Stories",
      description: "Read inspiring stories from successful immigrants and learn from their experiences and strategies",
      icon: "🌟",
      color: "from-yellow-500 to-orange-500"
    },
    {
      title: "Local Meetups",
      description: "Find and join local community meetups in your area to build your support network",
      icon: "🤝",
      color: "from-purple-500 to-violet-500"
    },
    {
      title: "Mentorship Program",
      description: "Get matched with experienced immigrants who can guide you through your immigration journey",
      icon: "👥",
      color: "from-pink-500 to-rose-500"
    },
    {
      title: "Resource Sharing",
      description: "Access and share helpful resources, documents, and tools with the community",
      icon: "📚",
      color: "from-indigo-500 to-blue-500"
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
            Community Support
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join our vibrant community of immigrants, experts, and supporters to make your journey easier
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold px-8 py-3 rounded-full hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105">
            Join Our Community
          </button>
        </motion.div>
      </div>
    </section>
  );
}