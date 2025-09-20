import React from 'react';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'Working Robot System - VANHSYA AI Immigration',
  description: 'Active VANHSYA AI robot system providing real-time immigration assistance',
};

export default function RobotSystemWorkingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full mb-4">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
            System Active
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Robot System - Live
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI robot system is currently operational and ready to assist with your immigration needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* System Status */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">System Status</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">AI Engine</span>
                <span className="text-green-600 font-medium">Online</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Response Time</span>
                <span className="text-green-600 font-medium">&lt; 2s</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Accuracy Rate</span>
                <span className="text-green-600 font-medium">98.5%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Uptime</span>
                <span className="text-green-600 font-medium">99.9%</span>
              </div>
            </div>
          </div>

          {/* Active Features */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Features</h2>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Document Analysis</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Eligibility Assessment</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Real-time Chat</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Multi-language Support</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Process Guidance</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <div className="font-medium text-blue-900">Start Chat</div>
                <div className="text-sm text-blue-600">Begin conversation with AI</div>
              </button>
              <button className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <div className="font-medium text-green-900">Check Eligibility</div>
                <div className="text-sm text-green-600">Assess your visa eligibility</div>
              </button>
              <button className="w-full text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                <div className="font-medium text-purple-900">Upload Documents</div>
                <div className="text-sm text-purple-600">Analyze your documents</div>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Assist</h2>
            <p className="text-gray-600 mb-6">
              Our AI robot system is fully operational and ready to help you with your immigration journey.
            </p>
            <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors">
              Connect Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}