import React from 'react';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'Simple Robot System - VANHSYA AI Immigration',
  description: 'Simplified VANHSYA AI robot system interface for easy immigration assistance',
};

export default function RobotSystemSimplePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Simple AI Robot System
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A streamlined interface for accessing VANHSYA AI immigration assistance.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">AI Assistant Ready</h2>
            <p className="text-gray-600 mb-6">
              Our simplified AI robot system is designed for easy interaction and quick assistance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Help</h3>
              <p className="text-gray-600 text-sm">Get instant answers to common immigration questions.</p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Document Check</h3>
              <p className="text-gray-600 text-sm">Verify your documents with our AI system.</p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Eligibility Test</h3>
              <p className="text-gray-600 text-sm">Check your eligibility for various visa programs.</p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Process Guide</h3>
              <p className="text-gray-600 text-sm">Step-by-step guidance through immigration processes.</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Start Conversation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}