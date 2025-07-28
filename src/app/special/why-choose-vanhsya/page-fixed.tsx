'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function WhyChooseVanhsyaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose VANHSYA?
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover what makes us the world's leading AI-powered immigration consultancy
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="text-xl font-semibold mb-4">AI-Powered Precision</h3>
            <p className="text-gray-600">Advanced artificial intelligence ensures 99.2% accuracy in application processing and success prediction.</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold mb-4">Lightning Speed</h3>
            <p className="text-gray-600">Process applications 70% faster than traditional methods with our automated systems.</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🛡️</span>
            </div>
            <h3 className="text-xl font-semibold mb-4">Fraud Protection</h3>
            <p className="text-gray-600">Revolutionary AI Scam Shield technology protects you from immigration fraud and scams.</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🏆</span>
            </div>
            <h3 className="text-xl font-semibold mb-4">Proven Success</h3>
            <p className="text-gray-600">Over 50,000 successful immigration cases with industry-leading success rates.</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="text-xl font-semibold mb-4">Global Reach</h3>
            <p className="text-gray-600">Comprehensive immigration services for 95+ countries with local expertise.</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="text-xl font-semibold mb-4">Cost Effective</h3>
            <p className="text-gray-600">Save up to 50% on immigration costs with our efficient AI-powered processes.</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-center mb-8">The VANHSYA Advantage</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Licensed Professionals</h4>
                  <p className="text-sm text-gray-600">Regulated Canadian Immigration Consultants (RCIC) and certified experts</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">24/7 AI Support</h4>
                  <p className="text-sm text-gray-600">Round-the-clock intelligent assistance and human expert backup</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Money-Back Guarantee</h4>
                  <p className="text-sm text-gray-600">Full refund if we can't achieve your immigration goals</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Transparent Pricing</h4>
                  <p className="text-sm text-gray-600">No hidden fees, clear pricing structure with detailed breakdowns</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Government Partnerships</h4>
                  <p className="text-sm text-gray-600">Direct partnerships with immigration authorities in 25+ countries</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Fast Processing</h4>
                  <p className="text-sm text-gray-600">70% faster application processing with AI automation</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-blue-600 text-sm">★</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Award-Winning Service</h4>
                  <p className="text-sm text-gray-600">Recognized as Best Immigration Consultancy 2024</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-blue-600 text-sm">★</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Data Security</h4>
                  <p className="text-sm text-gray-600">ISO 27001 certified with bank-level encryption</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-blue-600 text-sm">★</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Employer Network</h4>
                  <p className="text-sm text-gray-600">Access to 10,000+ verified employers worldwide</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-blue-600 text-sm">★</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Lifetime Support</h4>
                  <p className="text-sm text-gray-600">Continued guidance even after successful immigration</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-blue-600 text-sm">★</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Success Analytics</h4>
                  <p className="text-sm text-gray-600">Real-time tracking and success probability metrics</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                  <span className="text-blue-600 text-sm">★</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Multi-Language Support</h4>
                  <p className="text-sm text-gray-600">Support in 15+ languages with native speakers</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl text-white p-8 text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Ready to Experience the VANHSYA Difference?</h2>
          <p className="text-lg mb-6">Join 50,000+ successful immigrants who chose the smarter way</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105">
              Get Started Today
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors transform hover:scale-105">
              Free Consultation
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
