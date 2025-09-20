import React from 'react';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'WebGL Showcase - VANHSYA AI Immigration',
  description: 'Interactive WebGL showcase demonstrating advanced 3D visualization capabilities',
};

export default function WebGLShowcasePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">
            WebGL Showcase
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Explore our cutting-edge 3D visualization capabilities powered by WebGL technology. 
            Experience immersive graphics and interactive elements that enhance your immigration journey.
          </p>
        </div>

        {/* Main WebGL Canvas */}
        <div className="mb-16">
          <div className="w-full h-[600px] bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-2xl border border-white/10 backdrop-blur-sm flex items-center justify-center relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/30 rounded-full animate-pulse"></div>
              <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-purple-500/30 rounded-full animate-pulse animation-delay-1000"></div>
              <div className="absolute bottom-1/3 left-1/2 w-40 h-40 bg-pink-500/30 rounded-full animate-pulse animation-delay-2000"></div>
            </div>
            
            <div className="text-center z-10">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-spin">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">3D Interactive Canvas</h2>
              <p className="text-gray-300 mb-8">WebGL-powered visualization engine</p>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                Initialize WebGL
              </button>
            </div>
          </div>
        </div>

        {/* Feature Demonstrations */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">3D Models</h3>
            <p className="text-gray-300 mb-6">
              Interactive 3D models of documents, buildings, and immigration processes.
            </p>
            <button className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-all duration-300">
              View Models
            </button>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10l1 1v16l-1 1H6l-1-1V5l1-1z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Data Visualization</h3>
            <p className="text-gray-300 mb-6">
              Real-time 3D charts and graphs showing immigration statistics and trends.
            </p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all duration-300">
              View Charts
            </button>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Virtual Tours</h3>
            <p className="text-gray-300 mb-6">
              Immersive virtual tours of immigration offices and destination countries.
            </p>
            <button className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition-all duration-300">
              Start Tour
            </button>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Technical Specifications</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">WebGL 2.0</div>
              <p className="text-gray-300">Graphics API</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">60 FPS</div>
              <p className="text-gray-300">Smooth Animation</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">4K Ready</div>
              <p className="text-gray-300">High Resolution</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-400 mb-2">Cross-Platform</div>
              <p className="text-gray-300">Universal Support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}