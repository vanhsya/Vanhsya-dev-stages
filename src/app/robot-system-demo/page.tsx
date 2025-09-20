import React from 'react';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'Robot System Demo - VANHSYA AI Immigration',
  description: 'Interactive demonstration of VANHSYA AI robot system capabilities',
};

export default function RobotSystemDemoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            VANHSYA AI Robot System Demo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of immigration assistance with our advanced AI robot system.
          </p>
        </header>

        <article className="bg-white rounded-xl shadow-lg p-8 grid md:grid-cols-2 gap-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              AI Robot Capabilities
            </h2>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Real-time immigration consultation
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Document analysis and verification
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Multi-language support
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                24/7 availability
              </li>
            </ul>
          </section>
          
          <aside className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Demo Coming Soon
            </h3>
            <p className="text-gray-600 mb-4">
              Our interactive robot system demo is currently under development. 
              Stay tuned for an immersive experience showcasing our AI capabilities.
            </p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Get Notified
            </button>
          </aside>
        </article>
      </section>
    </main>
  );
}