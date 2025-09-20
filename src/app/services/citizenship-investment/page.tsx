import React from 'react';
import { Metadata } from 'next/types';
import { FaCrown, FaBuilding, FaChartLine, FaUsers, FaArrowRight, FaEnvelope, FaGem } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Citizenship by Investment - Coming Soon | VANHSYA AI Immigration',
  description: 'Premium citizenship programs for high-net-worth individuals seeking global freedom. Exclusive investment-based citizenship services launching soon.',
};

export default function CitizenshipInvestmentPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <aside className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10"></aside>
        
        <article className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <header className="mb-12">
            <span className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-purple-800 bg-purple-100 rounded-full">
              <FaGem className="mr-2" />
              Ultra Premium Service
            </span>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Citizenship by Investment
              <span className="block text-3xl md:text-4xl text-purple-600 mt-2">Coming Soon</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Premium citizenship programs for high-net-worth individuals seeking global freedom. 
              Exclusive investment opportunities starting from $50,000 USD.
            </p>
          </header>

          {/* Icon Display */}
          <aside className="mb-12">
            <span className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-2xl">
              <FaCrown className="text-5xl text-white" />
            </span>
          </aside>
        </article>
      </section>

      {/* Investment Options Preview */}
      <section className="py-16 bg-white/50">
        <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Investment Pathways</h2>
            <p className="text-lg text-gray-600">Multiple routes to citizenship through strategic investments</p>
          </header>

          <section className="grid md:grid-cols-3 gap-8">
            <article className="text-center p-6 bg-white rounded-2xl shadow-sm border border-purple-100">
              <span className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <FaBuilding className="text-2xl text-white" />
              </span>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Real Estate</h3>
              <p className="text-gray-600 mb-3">Luxury property investments in prime locations</p>
              <span className="text-sm font-medium text-green-600">From $250,000</span>
            </article>

            <article className="text-center p-6 bg-white rounded-2xl shadow-sm border border-purple-100">
              <span className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <FaChartLine className="text-2xl text-white" />
              </span>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Business Investment</h3>
              <p className="text-gray-600 mb-3">Strategic business ventures and job creation</p>
              <span className="text-sm font-medium text-blue-600">From $100,000</span>
            </article>

            <article className="text-center p-6 bg-white rounded-2xl shadow-sm border border-purple-100">
              <span className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <FaUsers className="text-2xl text-white" />
              </span>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Government Funds</h3>
              <p className="text-gray-600 mb-3">Direct contribution to national development</p>
              <span className="text-sm font-medium text-purple-600">From $50,000</span>
            </article>
          </section>
        </article>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Exclusive Benefits</h2>
            <p className="text-xl text-gray-300">What you gain with citizenship by investment</p>
          </header>

          <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <article className="text-center p-4">
              <span className="text-3xl font-bold text-purple-400 block mb-2">180+</span>
              <span className="text-gray-300">Visa-Free Countries</span>
            </article>
            <article className="text-center p-4">
              <span className="text-3xl font-bold text-blue-400 block mb-2">3-6</span>
              <span className="text-gray-300">Months Processing</span>
            </article>
            <article className="text-center p-4">
              <span className="text-3xl font-bold text-green-400 block mb-2">100%</span>
              <span className="text-gray-300">Family Inclusion</span>
            </article>
            <article className="text-center p-4">
              <span className="text-3xl font-bold text-yellow-400 block mb-2">24/7</span>
              <span className="text-gray-300">Concierge Support</span>
            </article>
          </section>
        </article>
      </section>

      {/* VIP Waitlist */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <header className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">Join the VIP Waitlist</h2>
            <p className="text-xl text-purple-100">
              Exclusive early access to citizenship by investment programs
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
                className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <FaEnvelope />
                Join VIP
              </button>
            </section>
          </form>

          <aside className="mt-6 text-sm text-purple-100">
            Priority access for qualified investors. Minimum investment from $50,000 USD.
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