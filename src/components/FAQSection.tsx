import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqData = [
  {
    question: "What makes Vanhsya different from other immigration consultants?",
    answer: "Vanhsya combines cutting-edge AI technology with expert human knowledge to provide personalized immigration solutions. Our AI-powered tools analyze your profile, predict success rates, and create customized pathways, while our experienced consultants provide human oversight and support throughout your journey."
  },
  {
    question: "How accurate are your AI-powered eligibility assessments?",
    answer: "Our AI algorithms are trained on thousands of successful immigration cases and continuously updated with the latest immigration policies. Our assessments achieve 98% accuracy in predicting eligibility and success rates, helping you make informed decisions about your immigration strategy."
  },
  {
    question: "Which countries do you provide immigration services for?",
    answer: "We provide comprehensive immigration services for over 50 countries worldwide, including popular destinations like Canada, Australia, United Kingdom, United States, Germany, New Zealand, Singapore, UAE, and many more. Our AI tools are updated regularly with the latest immigration policies for each country."
  },
  {
    question: "How does your scam protection system work?",
    answer: "Our AI scam detector analyzes communication patterns, website authenticity, consultant credentials, and regulatory compliance to identify potential fraud. We cross-reference against official government databases and maintain a blacklist of known fraudulent operators to protect our clients."
  },
  {
    question: "What is your success rate for immigration applications?",
    answer: "We maintain a 98% success rate for immigration applications when clients follow our AI-recommended pathways and expert guidance. Our success is built on thorough eligibility assessments, proper documentation, and strategic application timing based on AI analysis of current immigration trends."
  },
  {
    question: "How long does the immigration process typically take?",
    answer: "Processing times vary by country and immigration program. Our AI tools provide real-time estimates based on current government processing times and your specific profile. Generally, Express Entry systems take 6-12 months, while family sponsorship can take 12-24 months. We provide accurate timelines during your assessment."
  },
  {
    question: "Do you provide support after I receive my visa?",
    answer: "Yes, our services extend beyond visa approval. We provide settlement services, job search assistance, housing support, and integration guidance. Our AI-powered settlement tools help you adapt to your new country with local insights, cultural tips, and practical resources."
  },
  {
    question: "How much do your services cost?",
    answer: "We offer transparent pricing with no hidden fees. Our AI assessment is free, and our consultation services start at competitive rates. Premium services include comprehensive application support, document preparation, and ongoing guidance. Contact us for a personalized quote based on your specific needs."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-neutral-900 to-neutral-950">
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
            <HelpCircle className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">Frequently Asked Questions</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Common Immigration Questions
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
            Get answers to the most common questions about immigration, our AI tools, and how we can help you achieve your global goals.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqData.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-neutral-800/50 backdrop-blur-sm rounded-2xl border border-neutral-700/50 overflow-hidden hover:border-neutral-600 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-neutral-800/30 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-blue-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-neutral-400" />
                  )}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4">
                      <p className="text-neutral-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl p-8 border border-blue-500/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4">
              Still Have Questions?
            </h3>
            <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
              Our AI-powered immigration experts are here to provide personalized answers to your specific situation. 
              Book a consultation or try our free assessment to get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/ai-tools/eligibility-calculator"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Free Assessment
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.a>
              
              <motion.a
                href="/consultation"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-3 border-2 border-neutral-600 text-neutral-300 font-semibold rounded-full hover:border-white hover:text-white transition-all duration-300"
              >
                Book Consultation
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;