import React from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Calculator, 
  Shield, 
  FileText, 
  CheckSquare, 
  Bot,
  TrendingUp,
  Zap
} from 'lucide-react';

const aiTools = [
  {
    title: "Eligibility Calculator",
    description: "AI-powered assessment to determine your immigration eligibility across multiple countries.",
    icon: Calculator,
    color: "from-blue-500 to-cyan-500",
    href: "/ai-tools/eligibility-calculator",
    features: ["Multi-country analysis", "Real-time scoring", "Point optimization"],
    category: "Assessment"
  },
  {
    title: "Scam Detector",
    description: "Advanced AI that identifies potential immigration fraud and unauthorized consultants.",
    icon: Shield,
    color: "from-red-500 to-orange-500",
    href: "/ai-tools/scam-detector",
    features: ["Fraud detection", "Risk assessment", "Consultant verification"],
    category: "Safety"
  },
  {
    title: "Document Wizard",
    description: "Smart document preparation with AI-powered templates and validation.",
    icon: FileText,
    color: "from-green-500 to-emerald-500",
    href: "/ai-tools/document-wizard",
    features: ["Smart templates", "Auto-validation", "Format checking"],
    category: "Documentation"
  },
  {
    title: "Checklist Assistant",
    description: "AI-generated personalized checklists for your specific immigration pathway.",
    icon: CheckSquare,
    color: "from-purple-500 to-indigo-500",
    href: "/ai-tools/checklist-assistant",
    features: ["Personalized lists", "Progress tracking", "Deadline reminders"],
    category: "Organization"
  },
  {
    title: "AI Chatbot",
    description: "24/7 intelligent assistant for instant immigration questions and guidance.",
    icon: Bot,
    color: "from-pink-500 to-rose-500",
    href: "/ai-tools/chatbot",
    features: ["24/7 availability", "Instant responses", "Multi-language support"],
    category: "Support"
  },
  {
    title: "Trends Analyzer",
    description: "AI analysis of immigration trends and success rates for informed decisions.",
    icon: TrendingUp,
    color: "from-yellow-500 to-amber-500",
    href: "/ai-tools/trends-analyzer",
    features: ["Trend analysis", "Success predictions", "Market insights"],
    category: "Analytics"
  },
  {
    title: "Smart Matcher",
    description: "AI-powered matching system connecting you with the best immigration programs.",
    icon: Brain,
    color: "from-indigo-500 to-purple-500",
    href: "/ai-tools/smart-matcher",
    features: ["Program matching", "Eligibility scoring", "Pathway optimization"],
    category: "Matching"
  },
  {
    title: "Rapid Processor",
    description: "Accelerated application processing with AI-powered document review and submission.",
    icon: Zap,
    color: "from-cyan-500 to-blue-500",
    href: "/ai-tools/rapid-processor",
    features: ["Fast processing", "Error detection", "Auto-submission"],
    category: "Processing"
  }
];

const categories = ["All", "Assessment", "Safety", "Documentation", "Organization", "Support", "Analytics", "Matching", "Processing"];

const AIToolsShowcase = () => {
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredTools = selectedCategory === "All" 
    ? aiTools 
    : aiTools.filter(tool => tool.category === selectedCategory);

  return (
    <section className="py-20 bg-gradient-to-b from-neutral-950 to-neutral-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-300 px-4 py-2 rounded-full border border-blue-500/30 mb-6">
            <Brain className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">AI-Powered Tools</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Revolutionize Your Immigration Journey
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
            Harness the power of artificial intelligence to navigate complex immigration processes with confidence and precision.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool, index) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-6 border border-neutral-700/50 hover:border-neutral-600 transition-all duration-300 hover:transform hover:scale-105 h-full">
                {/* Category Badge */}
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs text-neutral-400 bg-neutral-700 px-2 py-1 rounded-full">
                    {tool.category}
                  </span>
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${tool.color} flex items-center justify-center`}>
                    <tool.icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white mb-2">
                  {tool.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-300 mb-4 text-sm leading-relaxed">
                  {tool.description}
                </p>

                {/* Features */}
                <div className="space-y-1 mb-4">
                  {tool.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-1 h-1 bg-blue-400 rounded-full" />
                      <span className="text-neutral-300 text-xs">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="mt-auto">
                  <a
                    href={tool.href}
                    className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-200 text-sm font-medium"
                  >
                    Try Now
                    <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl p-8 border border-blue-500/30 backdrop-blur-sm"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-white mb-2">50K+</div>
              <div className="text-neutral-300 text-sm">Assessments Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">98%</div>
              <div className="text-neutral-300 text-sm">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-neutral-300 text-sm">AI Support</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">50+</div>
              <div className="text-neutral-300 text-sm">Countries Covered</div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Experience the Future of Immigration
          </h3>
          <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
            Join thousands of satisfied clients who have successfully navigated their immigration journey with our AI-powered tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/ai-tools/eligibility-calculator"
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
            >
              Start Free Assessment
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="/consultation"
              className="inline-flex items-center px-8 py-3 border-2 border-neutral-600 text-neutral-300 font-semibold rounded-full hover:border-white hover:text-white transition-all duration-300"
            >
              Book Consultation
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIToolsShowcase;