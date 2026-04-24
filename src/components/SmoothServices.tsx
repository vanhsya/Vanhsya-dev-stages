import React from 'react';
import { motion } from 'framer-motion';
import { 
  GlobeAltIcon, 
  DocumentTextIcon, 
  CalculatorIcon, 
  ShieldCheckIcon,
  AcademicCapIcon,
  BriefcaseIcon 
} from '@heroicons/react/24/outline';

const services = [
  {
    title: "Immigration Assessment",
    description: "Comprehensive evaluation of your eligibility for various immigration programs",
    icon: GlobeAltIcon,
    color: "from-blue-500 to-cyan-500",
    href: "/ai-tools/eligibility-calculator"
  },
  {
    title: "Document Preparation",
    description: "Professional assistance with all required documentation and paperwork",
    icon: DocumentTextIcon,
    color: "from-green-500 to-emerald-500",
    href: "/ai-tools/document-wizard"
  },
  {
    title: "Eligibility Calculator",
    description: "AI-powered tool to calculate your immigration eligibility scores",
    icon: CalculatorIcon,
    color: "from-purple-500 to-indigo-500",
    href: "/ai-tools/eligibility-calculator"
  },
  {
    title: "Scam Protection",
    description: "Advanced AI scam detection to protect you from immigration fraud",
    icon: ShieldCheckIcon,
    color: "from-red-500 to-orange-500",
    href: "/ai-tools/scam-detector"
  },
  {
    title: "Study Abroad",
    description: "Complete guidance for international students and academic programs",
    icon: AcademicCapIcon,
    color: "from-yellow-500 to-amber-500",
    href: "/countries/australia"
  },
  {
    title: "Work Permits",
    description: "Assistance with work visa applications and employment opportunities",
    icon: BriefcaseIcon,
    color: "from-pink-500 to-rose-500",
    href: "/countries/canada"
  }
];

export default function SmoothServices() {
  return (
    <section className="py-20 bg-gradient-to-b from-neutral-900 to-neutral-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Immigration Services
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
            Comprehensive AI-powered immigration solutions tailored to your specific needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-6 border border-neutral-700/50 hover:border-neutral-600 transition-all duration-300 hover:transform hover:scale-105">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-neutral-300 mb-4">
                  {service.description}
                </p>
                <a
                  href={service.href}
                  className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-200"
                >
                  Learn More
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="/ai-tools"
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            Explore All AI Tools
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}