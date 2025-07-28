'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaPlane, 
  FaCheck, 
  FaClock,
  FaCalculator,
  FaPhoneAlt,
  FaPassport,
  FaGlobe,
  FaTrophy
} from 'react-icons/fa';
import Footer from '@/components/Footer';
import BackNavigation from '@/components/BackNavigation';

const touristDestinations = [
  {
    country: 'Canada',
    flag: '🇨🇦',
    visas: [
      {
        name: 'Visitor Visa',
        duration: '6 months',
        timeline: '2-4 weeks',
        highlights: ['Multiple entry available', 'Family inclusion', 'Business visits allowed']
      },
      {
        name: 'Electronic Travel Authorization',
        duration: '5 years',
        timeline: 'Few minutes',
        highlights: ['Online application', 'Visa-exempt countries', 'Quick processing']
      }
    ]
  },
  {
    country: 'Australia',
    flag: '🇦🇺',
    visas: [
      {
        name: 'Visitor Visa (600)',
        duration: '12 months',
        timeline: '1-4 weeks',
        highlights: ['Tourism & business', 'Family visits', 'Medical treatment']
      }
    ]
  },
  {
    country: 'United Kingdom',
    flag: '🇬🇧',
    visas: [
      {
        name: 'Standard Visitor Visa',
        duration: '6 months',
        timeline: '3-6 weeks',
        highlights: ['Tourism & business', 'Academic visits', 'Medical treatment']
      }
    ]
  },
  {
    country: 'United States',
    flag: '🇺🇸',
    visas: [
      {
        name: 'B-1/B-2 Tourist Visa',
        duration: '10 years',
        timeline: '2-8 weeks',
        highlights: ['Tourism & business', 'Medical treatment', 'Social visits']
      }
    ]
  }
];

const successMetrics = [
  { number: '99%', label: 'Approval Rate', icon: FaTrophy },
  { number: '15,000+', label: 'Visas Processed', icon: FaPassport },
  { number: '2-4 weeks', label: 'Average Processing', icon: FaClock },
  { number: '120+', label: 'Countries Covered', icon: FaGlobe }
];

export default function TouristVisaPage() {
  return (
    <div className="min-h-screen bg-white">
      <BackNavigation currentPage="Tourist Visa" />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <FaPlane className="text-6xl mx-auto mb-6 text-cyan-300" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Tourist Visa Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-cyan-100">
              Explore the world with confidence through our expert tourist visa and travel documentation services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="btn-primary bg-white text-blue-600 hover:bg-gray-100"
              >
                <FaCalculator className="mr-2" />
                Check Requirements
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="btn-outline border-white text-white hover:bg-white hover:text-blue-600"
              >
                <FaPhoneAlt className="mr-2" />
                Travel Consultation
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {successMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <metric.icon className="text-2xl text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">{metric.number}</div>
                <div className="text-gray-600">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tourist Destinations */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg mb-4">Popular Tourist Destinations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive visa services for the world's most sought-after travel destinations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {touristDestinations.map((destination, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6">
                  <div className="flex items-center">
                    <span className="text-4xl mr-4">{destination.flag}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{destination.country}</h3>
                      <p className="text-gray-600">Multiple visa options available</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    {destination.visas.map((visa, visaIndex) => (
                      <div key={visaIndex} className="border rounded-lg p-4">
                        <h4 className="font-bold text-lg mb-2">{visa.name}</h4>
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <span className="text-gray-600 text-sm">Duration:</span>
                            <div className="font-medium">{visa.duration}</div>
                          </div>
                          <div>
                            <span className="text-gray-600 text-sm">Processing:</span>
                            <div className="font-medium">{visa.timeline}</div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-700 mb-2 text-sm">Key Features:</h5>
                          <ul className="space-y-1">
                            {visa.highlights.map((highlight, hlIndex) => (
                              <li key={hlIndex} className="flex items-center text-sm">
                                <FaCheck className="text-green-500 mr-2 text-xs" />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-600 text-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Travel Journey?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Let our expert team handle your tourist visa application while you focus on planning your perfect trip
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="btn-primary bg-white text-blue-600 hover:bg-gray-100"
              >
                <FaCalculator className="mr-2" />
                Check Visa Requirements
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="btn-outline border-white text-white hover:bg-white hover:text-blue-600"
              >
                <FaPhoneAlt className="mr-2" />
                Schedule Consultation
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
