import React from 'react';
import { Metadata } from 'next/types';
import { FaPassport, FaGlobe, FaShieldAlt, FaCrown, FaArrowRight, FaEnvelope } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Second Passport Services - Coming Soon | VANHSYA AI Immigration',
  description: 'Exclusive dual citizenship programs for global mobility and investment opportunities. Premium second passport services launching soon.',
};

export default function SecondPassportPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <aside className="absolute inset-0 bg-gradient-to-r from-yellow-600/10 to-orange-600/10"></aside>
        
        <article className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <header className="mb-12">
            <span className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-yellow-800 bg-yellow-100 rounded-full">
              <FaCrown className="mr-2" />
              Premium Service
            </span>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Second Passport
              <span className="block text-3xl md:text-4xl text-yellow-600 mt-2">Coming Soon</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Exclusive dual citizenship programs for global mobility and investment opportunities. 
              Premium services launching soon for high-net-worth individuals.
            </p>
          </header>

          {/* Icon Display */}
          <aside className="mb-12">
            <span className="w-32 h-32 mx-auto bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
              <FaPassport className="text-5xl text-white" />
            </span>
          </aside>
        </article>
      </section>

      {/* Features Preview */}
      <section className="py-16 bg-white/50">
        <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What to Expect</h2>
            <p className="text-lg text-gray-600">Premium features designed for global citizens</p>
          </header>

          <section className="grid md:grid-cols-3 gap-8">
            <article className="text-center p-6 bg-white rounded-2xl shadow-sm border border-yellow-100">
              <span className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <FaGlobe className="text-2xl text-white" />
              </span>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Global Mobility</h3>
              <p className="text-gray-600">Access to visa-free travel to 150+ countries worldwide</p>
            </article>

            <article className="text-center p-6 bg-white rounded-2xl shadow-sm border border-yellow-100">
              <span className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                <FaShieldAlt className="text-2xl text-white" />
              </span>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Asset Protection</h3>
              <p className="text-gray-600">Secure your wealth with international diversification</p>
            </article>

            <article className="text-center p-6 bg-white rounded-2xl shadow-sm border border-yellow-100">
              <span className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <FaCrown className="text-2xl text-white" />
              </span>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Premium Support</h3>
              <p className="text-gray-600">Dedicated concierge service throughout the process</p>
            </article>
          </section>
        </article>
      </section>

      {/* Notification Signup */}
      <section className="py-16 bg-gradient-to-r from-yellow-600 to-orange-600">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <header className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">Be the First to Know</h2>
            <p className="text-xl text-yellow-100">
              Join our exclusive waitlist and get early access to second passport programs
            </p>
          </header>

          <form className="max-w-md mx-auto">
            <section className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl border-0 focus:ring-2 focus:ring-white/50 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-yellow-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <FaEnvelope />
                Notify Me
              </button>
            </section>
          </form>

          <aside className="mt-6 text-sm text-yellow-100">
            No spam, unsubscribe at any time. Premium services starting from $25,000 USD.
          </aside>
        </article>
      </section>

      {/* Back to Services */}
      <footer className="py-12 bg-gray-50">
        <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <a
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors"
          >
            <FaArrowRight className="rotate-180" />
            Back to All Services
          </a>
        </nav>
      </footer>
    </main>
  );
}