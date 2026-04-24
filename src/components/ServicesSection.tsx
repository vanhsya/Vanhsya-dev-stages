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
    description: "Comprehensive evaluation of your eligibility for various immigration programs with AI-powered analysis.",
    icon: GlobeAltIcon,
    color: "from-blue-500 to-cyan-500",
    href: "/ai-tools/eligibility-calculator",
    features: ["AI-powered evaluation", "Multiple pathways", "Success prediction"]
  },
  {
    title: "Document Preparation",
    description: "Professional assistance with all required documentation and paperwork using smart templates.",
    icon: DocumentTextIcon,
    color: "from-green-500 to-emerald-500",
    href: "/ai-tools/document-wizard",
    features: ["Smart templates", "Auto-validation", "Format checking"]
  },
  {
    title: "Eligibility Calculator",
    description: "Advanced AI tool to calculate your immigration eligibility scores across multiple countries.",
    icon: CalculatorIcon,
    color: "from-purple-500 to-indigo-500",
    href: "/ai-tools/eligibility-calculator",
    features: ["Multi-country support", "Real-time updates", "Point optimization"]
  },
  {
    title: "Scam Protection",
    description: "Advanced AI scam detection to protect you from immigration fraud and unauthorized consultants.",
    icon: ShieldCheckIcon,
    color: "from-red-500 to-orange-500",
    href: "/ai-tools/scam-detector",
    features: ["Fraud detection", "Consultant verification", "Risk assessment"]
  },
  {
    title: "Study Abroad",
    description: "Complete guidance for international students and academic programs worldwide.",
    icon: AcademicCapIcon,
    color: "from-yellow-500 to-amber-500",
    href: "/countries/australia",
    features: ["University matching", "Scholarship finder", "Visa guidance"]
  },
  {
    title: "Work Permits",
    description: "Assistance with work visa applications and employment opportunities globally.",
    icon: BriefcaseIcon,
    color: "from-pink-500 to-rose-500",
    href: "/countries/canada",
    features: ["Job matching", "Work visa support", "Employer connect"]
  }
];

const ServicesSection = () => {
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
            Comprehensive AI-powered immigration solutions tailored to your specific needs. 
            From assessment to application, we're with you every step of the way.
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
              <div className="bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-6 border border-neutral-700/50 hover:border-neutral-600 transition-all duration-300 hover:transform hover:scale-105 h-full">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-300 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                      <span className="text-neutral-300 text-xs">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="mt-auto">
                  <a
                    href={service.href}
                    className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-200 text-sm font-medium"
                  >
                    Learn More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl p-8 border border-blue-500/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Start Your Immigration Journey?
            </h3>
            <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
              Take the first step towards your global future. Our AI-powered assessment will help you understand your options and create a personalized immigration roadmap.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/ai-tools/eligibility-calculator"
                className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Free Assessment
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
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;