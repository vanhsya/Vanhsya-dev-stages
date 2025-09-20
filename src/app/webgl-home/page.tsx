import React from 'react';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'WebGL Home - VANHSYA AI Immigration',
  description: 'Interactive WebGL-powered home page for VANHSYA AI Immigration',
};

export default function WebGLHomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <aside className="absolute inset-0 opacity-20">
        <span className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></span>
        <span className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></span>
        <span className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></span>
      </aside>

      <section className="relative z-10 min-h-screen flex items-center justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <article>
          <header className="mb-16">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                VANHSYA
              </span>
              <br />
              <span className="text-4xl md:text-6xl">AI Immigration</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12">
              Experience the future of immigration assistance with our cutting-edge AI technology 
              and immersive 3D interface.
            </p>
          </header>

          {/* Interactive 3D Canvas Placeholder */}
          <section className="mb-16 w-full h-96 bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-2xl border border-white/10 backdrop-blur-sm flex items-center justify-center">
            <aside className="text-center">
              <span className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-spin">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>
              <h3 className="text-2xl font-bold text-white mb-4">3D Interactive Experience</h3>
              <p className="text-gray-300">WebGL-powered visualization coming soon</p>
            </aside>
          </section>

          {/* Action Buttons */}
          <nav className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              Start Your Journey
            </button>
            <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20">
              Explore Features
            </button>
          </nav>

          {/* Feature Grid */}
          <section className="grid md:grid-cols-3 gap-8">
            <article className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <span className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <h3 className="text-xl font-bold text-white mb-4">AI-Powered Analysis</h3>
              <p className="text-gray-300">Advanced artificial intelligence analyzes your documents and provides personalized recommendations.</p>
            </article>

            <article className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <span className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <h3 className="text-xl font-bold text-white mb-4">Global Coverage</h3>
              <p className="text-gray-300">Comprehensive immigration services for countries worldwide with up-to-date legal information.</p>
            </article>

            <article className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <span className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <h3 className="text-xl font-bold text-white mb-4">24/7 Support</h3>
              <p className="text-gray-300">Round-the-clock assistance with our AI chatbot and expert human support when needed.</p>
            </article>
          </section>
        </article>
      </section>

      {/* Floating Elements */}
      <aside className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full animate-bounce"></aside>
      <aside className="absolute top-40 right-20 w-6 h-6 bg-purple-400 rounded-full animate-bounce animation-delay-1000"></aside>
      <aside className="absolute bottom-20 left-20 w-5 h-5 bg-pink-400 rounded-full animate-bounce animation-delay-2000"></aside>
      <aside className="absolute bottom-40 right-10 w-3 h-3 bg-cyan-400 rounded-full animate-bounce animation-delay-3000"></aside>
    </main>
  );
}