'use client';
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock, 
  FaCalendarAlt, 
  FaArrowRight,
  FaCheckCircle,
  FaWhatsapp,
  FaComments
} from 'react-icons/fa';

interface ContactMethod {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  value: string;
  href: string;
  color: string;
  available: string;
}

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', country: '', service: '', message: '' });
    }, 2000);
  };

  const contactMethods: ContactMethod[] = [
    {
      icon: FaPhone,
      title: 'Call Us',
      description: 'Speak directly with our immigration experts',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
      color: 'bg-blue-500',
      available: 'Mon-Fri 9AM-6PM EST'
    },
    {
      icon: FaWhatsapp,
      title: 'WhatsApp',
      description: 'Quick responses via WhatsApp messaging',
      value: '+1 (555) 123-4567',
      href: 'https://wa.me/15551234567',
      color: 'bg-green-500',
      available: '24/7 Quick Response'
    },
    {
      icon: FaEnvelope,
      title: 'Email Us',
      description: 'Send us your detailed inquiry',
      value: 'info@vanhsya.com',
      href: 'mailto:info@vanhsya.com',
      color: 'bg-purple-500',
      available: 'Response within 2 hours'
    },
    {
      icon: FaComments,
      title: 'Live Chat',
      description: 'Chat with our support team',
      value: 'Start Chat',
      href: '#chat',
      color: 'bg-orange-500',
      available: 'Available 24/7'
    }
  ];

  const services = [
    'Work Visa',
    'Study Visa',
    'Business Visa', 
    'Family Visa',
    'Tourist Visa',
    'Permanent Residency',
    'General Inquiry'
  ];

  const countries = [
    'Canada',
    'Australia', 
    'United States',
    'United Kingdom',
    'Germany',
    'New Zealand',
    'Other'
  ];

  if (isSubmitted) {
    return (
      <section className="relative py-32 overflow-hidden bg-gradient-to-b from-neutral-950 via-slate-950 to-neutral-950">
        {/* Premium Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-10">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-gradient-to-r from-green-400 to-cyan-400"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${Math.random() * 3 + 1}px`,
                  height: `${Math.random() * 3 + 1}px`,
                }}
                animate={{
                  y: [-10, -30, -10],
                  opacity: [0.3, 0.8, 0.3],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <FaCheckCircle className="text-3xl text-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              Thank You for Your Interest!
            </h2>
            <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
              Your consultation request has been received. One of our immigration experts will contact you within 24 hours to discuss your case in detail.
            </p>
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-lg p-6 shadow-lg border border-white/20">
              <h3 className="font-bold text-white mb-4">What happens next?</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold text-sm">1</span>
                  </div>
                  <span className="text-gray-300">Initial consultation call (30 minutes, FREE)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold text-sm">2</span>
                  </div>
                  <span className="text-gray-300">Case assessment and eligibility review</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold text-sm">3</span>
                  </div>
                  <span className="text-gray-300">Customized immigration strategy proposal</span>
                </div>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setIsSubmitted(false)}
              className="mt-6 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-bold rounded-lg transition-all duration-300 shadow-lg"
            >
              Submit Another Inquiry
            </motion.button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-neutral-950 via-slate-950 to-neutral-950">
      {/* Premium Background Effects */}
      <div className="absolute inset-0">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-purple-400 to-cyan-400"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
              }}
              animate={{
                y: [-20, -40, -20],
                opacity: [0.3, 0.8, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-cyan-900/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
            Ready to Start Your <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Immigration Journey</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Get personalized guidance from our licensed immigration experts. Your first consultation is completely free, 
            with no hidden fees or obligations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-8 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Get in Touch</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.title}
                  href={method.href}
                  whileHover={{ y: -5, scale: 1.02 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-xl border border-white/20 hover:border-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${method.color === 'bg-blue-500' ? 'from-blue-500 to-blue-600' : method.color === 'bg-green-500' ? 'from-green-500 to-green-600' : method.color === 'bg-purple-500' ? 'from-purple-500 to-purple-600' : 'from-orange-500 to-orange-600'} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    <method.icon className="text-white text-xl" />
                  </div>
                  <h4 className="font-bold text-white mb-2 text-lg">{method.title}</h4>
                  <p className="text-gray-300 text-sm mb-2">{method.description}</p>
                  <p className="font-medium bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-1">{method.value}</p>
                  <p className="text-xs text-gray-400">{method.available}</p>
                </motion.a>
              ))}
            </div>

            {/* Office Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 backdrop-blur-md rounded-xl p-6 border border-purple-400/30"
            >
              <h4 className="font-bold text-white mb-4 flex items-center text-lg">
                <FaMapMarkerAlt className="mr-2 text-purple-400" />
                Our Office
              </h4>
              <div className="space-y-2 text-gray-300">
                <p>123 Immigration Plaza, Suite 500</p>
                <p>Toronto, ON M5V 3A1, Canada</p>
                <div className="flex items-center mt-4">
                  <FaClock className="mr-2 text-cyan-400" />
                  <span>Monday - Friday: 9:00 AM - 6:00 PM EST</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <h3 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Free Consultation Request</h3>
              <p className="text-gray-300 mb-6">Tell us about your immigration goals and we'll provide personalized guidance.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition-all text-white placeholder-gray-400 backdrop-blur-sm"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition-all text-white placeholder-gray-400 backdrop-blur-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition-all text-white placeholder-gray-400 backdrop-blur-sm"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Destination Country
                    </label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition-all text-white backdrop-blur-sm"
                    >
                      <option value="" className="text-gray-800">Select a country</option>
                      {countries.map((country) => (
                        <option key={country} value={country} className="text-gray-800">{country}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition-all text-white backdrop-blur-sm"
                  >
                    <option value="" className="text-gray-800">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service} className="text-gray-800">{service}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Tell us about your situation
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-400 transition-all resize-none text-white placeholder-gray-400 backdrop-blur-sm"
                    placeholder="Please describe your immigration goals, timeline, and any specific questions you have..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className={`w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-bold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl group ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <FaCalendarAlt className="mr-2" />
                      Request Free Consultation
                      <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </motion.button>

                <p className="text-xs text-gray-400 text-center">
                  By submitting this form, you agree to our privacy policy. We never share your information with third parties.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
