'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle, XCircle, Clock, Server, Database, Shield, Settings, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface TestResult {
  endpoint: string;
  method: string;
  status: 'pending' | 'success' | 'error';
  response?: any;
  error?: string;
  duration?: number;
}

export default function TestApiPage() {
  const [tests, setTests] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedTest, setSelectedTest] = useState<string>('all');

  const apiTests = [
    { endpoint: '/api/test', method: 'GET', name: 'Basic API Test' },
    { endpoint: '/api/test?type=health', method: 'GET', name: 'Health Check' },
    { endpoint: '/api/test?type=database', method: 'GET', name: 'Database Status' },
    { endpoint: '/api/test?type=auth', method: 'GET', name: 'Authentication Service' },
    { endpoint: '/api/test?type=services', method: 'GET', name: 'Service Status' },
    { endpoint: '/api/test', method: 'POST', name: 'POST Request Test' },
    { endpoint: '/api/health', method: 'GET', name: 'System Health' },
    { endpoint: '/api/analytics', method: 'GET', name: 'Analytics API' },
    { endpoint: '/api/contact', method: 'POST', name: 'Contact Form' }
  ];

  const runTest = async (test: typeof apiTests[0]) => {
    const startTime = Date.now();
    
    try {
      const options: RequestInit = {
        method: test.method,
        headers: {
          'Content-Type': 'application/json',
        }
      };

      if (test.method === 'POST') {
        options.body = JSON.stringify({
          test: true,
          timestamp: new Date().toISOString(),
          data: 'Sample test data'
        });
      }

      const response = await fetch(test.endpoint, options);
      const data = await response.json();
      const duration = Date.now() - startTime;

      return {
        endpoint: test.endpoint,
        method: test.method,
        status: (response.ok ? 'success' : 'error') as TestResult['status'],
        response: data,
        duration
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      return {
        endpoint: test.endpoint,
        method: test.method,
        status: 'error' as TestResult['status'],
        error: error instanceof Error ? error.message : 'Unknown error',
        duration
      };
    }
  };

  const runAllTests = async () => {
    setIsRunning(true);
    setTests([]);

    const testsToRun = selectedTest === 'all' 
      ? apiTests 
      : apiTests.filter(test => test.endpoint.includes(selectedTest));

    for (const test of testsToRun) {
      setTests(prev => [...prev, {
        endpoint: test.endpoint,
        method: test.method,
        status: 'pending'
      }]);

      const result = await runTest(test);
      
      setTests(prev => prev.map(t => 
        t.endpoint === result.endpoint && t.method === result.method 
          ? result 
          : t
      ));

      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    setIsRunning(false);
  };

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500 animate-spin" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusColor = (status: TestResult['status']) => {
    switch (status) {
      case 'pending':
        return 'border-yellow-500 bg-yellow-500/10';
      case 'success':
        return 'border-green-500 bg-green-500/10';
      case 'error':
        return 'border-red-500 bg-red-500/10';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-white mb-2"
            >
              VANHSYA API Testing Suite
            </motion.h1>
            <p className="text-gray-300">
              Comprehensive API endpoint testing and monitoring dashboard
            </p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={selectedTest}
              onChange={(e) => setSelectedTest(e.target.value)}
              className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white"
              disabled={isRunning}
            >
              <option value="all">All Tests</option>
              <option value="test">Core API</option>
              <option value="health">Health Checks</option>
              <option value="analytics">Analytics</option>
              <option value="contact">Contact API</option>
            </select>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={runAllTests}
              disabled={isRunning}
              className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 ${
                isRunning
                  ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              <Play className="w-5 h-5" />
              {isRunning ? 'Running Tests...' : 'Run Tests'}
            </motion.button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3">
              <Server className="w-8 h-8 text-blue-400" />
              <div>
                <h3 className="text-white font-semibold">Total Tests</h3>
                <p className="text-2xl font-bold text-blue-400">{apiTests.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-400" />
              <div>
                <h3 className="text-white font-semibold">Passed</h3>
                <p className="text-2xl font-bold text-green-400">
                  {tests.filter(t => t.status === 'success').length}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3">
              <XCircle className="w-8 h-8 text-red-400" />
              <div>
                <h3 className="text-white font-semibold">Failed</h3>
                <p className="text-2xl font-bold text-red-400">
                  {tests.filter(t => t.status === 'error').length}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-yellow-400" />
              <div>
                <h3 className="text-white font-semibold">Avg Response</h3>
                <p className="text-2xl font-bold text-yellow-400">
                  {tests.length > 0 
                    ? Math.round(tests.reduce((acc, t) => acc + (t.duration || 0), 0) / tests.length)
                    : 0}ms
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Test Results */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 overflow-hidden">
          <div className="p-6 border-b border-white/20">
            <h2 className="text-xl font-semibold text-white">Test Results</h2>
          </div>
          
          <div className="divide-y divide-white/10">
            {tests.length === 0 && !isRunning && (
              <div className="p-8 text-center text-gray-400">
                <Server className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No tests run yet. Click "Run Tests" to start testing the API endpoints.</p>
              </div>
            )}
            
            {tests.map((test, index) => (
              <motion.div
                key={`${test.endpoint}-${test.method}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-6 border-l-4 ${getStatusColor(test.status)}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(test.status)}
                    <div>
                      <h3 className="text-white font-semibold">
                        {test.method} {test.endpoint}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {apiTests.find(t => t.endpoint === test.endpoint && t.method === test.method)?.name}
                      </p>
                    </div>
                  </div>
                  {test.duration && (
                    <span className="text-sm text-gray-400">
                      {test.duration}ms
                    </span>
                  )}
                </div>
                
                {test.response && (
                  <div className="bg-black/20 rounded-lg p-4 mt-4">
                    <h4 className="text-white font-medium mb-2">Response:</h4>
                    <pre className="text-green-400 text-sm overflow-x-auto">
                      {JSON.stringify(test.response, null, 2)}
                    </pre>
                  </div>
                )}
                
                {test.error && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mt-4">
                    <h4 className="text-red-400 font-medium mb-2">Error:</h4>
                    <p className="text-red-300 text-sm">{test.error}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* API Documentation */}
        <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Available Endpoints</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {apiTests.map((test, index) => (
              <div key={index} className="bg-white/5 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    test.method === 'GET' ? 'bg-blue-500/20 text-blue-400' :
                    test.method === 'POST' ? 'bg-green-500/20 text-green-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {test.method}
                  </span>
                  <code className="text-gray-300 text-sm">{test.endpoint}</code>
                </div>
                <p className="text-gray-400 text-sm">{test.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}