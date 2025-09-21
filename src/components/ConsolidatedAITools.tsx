'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaCalculator, FaFileAlt, FaShieldAlt, FaComments, FaChartLine, FaUsers, FaGlobe } from 'react-icons/fa';

interface AITool {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: 'assessment' | 'documents' | 'security' | 'communication';
  accuracy: number;
  usage: string;
  features: string[];
  href: string;
}

const aiTools: AITool[] = [
  {
    id: 'eligibility-calculator',
    name: 'AI Eligibility Calculator',
    description: 'Get instant eligibility assessment for 195+ countries with 99.2% accuracy',
    icon: FaCalculator,
    category: 'assessment',
    accuracy: 99.2,
    usage: '50,000+ assessments',
    features: ['Instant results', 'Multi-country support', 'Detailed scoring', 'Pathway recommendations'],
    href: '/ai-tools/eligibility-calculator'
  },
  {
    id: 'document-wizard',
    name: 'Document Wizard',
    description: 'AI-powered document preparation and verification system',
    icon: FaFileAlt,
    category: 'documents',
    accuracy: 97.8,
    usage: '25,000+ documents',
    features: ['Auto-fill forms', 'Error detection', 'Compliance checking', 'Multi-language support'],
    href: '/ai-tools/document-wizard'
  },
  {
    id: 'scam-detector',
    name: 'Scam Shield AI',
    description: 'Advanced fraud detection to protect you from immigration scams',
    icon: FaShieldAlt,
    category: 'security',
    accuracy: 98.5,
    usage: '15,000+ scans',
    features: ['Real-time scanning', 'Database verification', 'Risk assessment', 'Alert system'],
    href: '/ai-tools/scam-detector'
  },
  {
    id: 'ai-chatbot',
    name: 'Immigration Assistant',
    description: '24/7 AI-powered immigration guidance and support',
    icon: FaComments,
    category: 'communication',
    accuracy: 95.1,
    usage: '100,000+ conversations',
    features: ['24/7 availability', 'Multi-language', 'Expert knowledge', 'Instant responses'],
    href: '/ai-tools/chatbot'
  },
  {
    id: 'migration-assistant',
    name: 'Migration Planner',
    description: 'Comprehensive migration planning with AI-powered insights',
    icon: FaChartLine,
    category: 'assessment',
    accuracy: 96.3,
    usage: '30,000+ plans',
    features: ['Timeline planning', 'Cost estimation', 'Risk analysis', 'Success prediction'],
    href: '/ai-tools/migration-assistant'
  },
  {
    id: 'checklist-assistant',
    name: 'Smart Checklist',
    description: 'Personalized document and requirement checklists',
    icon: FaUsers,
    category: 'documents',
    accuracy: 98.9,
    usage: '40,000+ checklists',
    features: ['Personalized lists', 'Progress tracking', 'Deadline reminders', 'Status updates'],
    href: '/ai-tools/checklist-assistant'
  }
];

const categories = {
  assessment: { name: 'Assessment Tools', color: 'from-blue-500 to-cyan-500', icon: FaCalculator },
  documents: { name: 'Document Tools', color: 'from-green-500 to-emerald-500', icon: FaFileAlt },
  security: { name: 'Security Tools', color: 'from-red-500 to-pink-500', icon: FaShieldAlt },
  communication: { name: 'Communication', color: 'from-purple-500 to-indigo-500', icon: FaComments }
};

const ConsolidatedAITools: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTool, setSelectedTool] = useState<AITool | null>(null);

  const filteredTools = selectedCategory === 'all' 
    ? aiTools 
    : aiTools.filter(tool => tool.category === selectedCategory);

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <FaRobot className="text-cyan-400" />
            AI-Powered Immigration Tools
          </h2>
          <p className="text-xl text-gray-300">Revolutionary AI technology to accelerate your immigration journey</p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-2 border border-white/20">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-white text-purple-900 shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              All Tools
            </button>
            {Object.entries(categories).map(([key, category]) => {
              const CategoryIcon = category.icon;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                    selectedCategory === key
                      ? 'bg-white text-purple-900 shadow-lg'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <CategoryIcon className="text-sm" />
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredTools.map((tool, index) => {
              const ToolIcon = tool.icon;
              const categoryConfig = categories[tool.category];
              
              return (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedTool(tool)}
                  className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 cursor-pointer hover:bg-white/15 transition-all"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${categoryConfig.color} rounded-2xl flex items-center justify-center mb-4`}>
                    <ToolIcon className="text-2xl text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{tool.name}</h3>
                  <p className="text-gray-300 mb-4">{tool.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">{tool.accuracy}%</div>
                      <div className="text-xs text-gray-400">Accuracy</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-cyan-400">{tool.usage}</div>
                      <div className="text-xs text-gray-400">Usage</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {tool.features.slice(0, 2).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full mt-4 bg-gradient-to-r ${categoryConfig.color} text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all`}
                  >
                    Try Now
                  </motion.button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Tool Detail Modal */}
        <AnimatePresence>
          {selectedTool && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedTool(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${categories[selectedTool.category].color} rounded-2xl flex items-center justify-center`}>
                    <selectedTool.icon className="text-2xl text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedTool.name}</h3>
                    <p className="text-gray-600">{selectedTool.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-green-50 p-4 rounded-xl text-center">
                    <div className="text-3xl font-bold text-green-600">{selectedTool.accuracy}%</div>
                    <div className="text-sm text-gray-600">Accuracy Rate</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-xl text-center">
                    <div className="text-lg font-bold text-blue-600">{selectedTool.usage}</div>
                    <div className="text-sm text-gray-600">Total Usage</div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Key Features</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedTool.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-700">
                        <div className="w-2 h-2 bg-cyan-500 rounded-full" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href={selectedTool.href}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex-1 bg-gradient-to-r ${categories[selectedTool.category].color} text-white py-3 rounded-xl font-semibold text-center hover:shadow-lg transition-all`}
                  >
                    Try This Tool
                  </motion.a>
                  <motion.button
                    onClick={() => setSelectedTool(null)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 border border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-all"
                  >
                    Close
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-20 bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">AI Performance Statistics</h3>
            <p className="text-gray-300">Real-time data from our AI-powered immigration platform</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400">260K+</div>
              <div className="text-gray-300">AI Assessments</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">97.8%</div>
              <div className="text-gray-300">Avg Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">24/7</div>
              <div className="text-gray-300">AI Availability</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">195+</div>
              <div className="text-gray-300">Countries</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ConsolidatedAITools;