'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ErrorBoundary } from '@/components/ErrorHandling';

// Component that intentionally throws errors for testing
const ErrorTrigger: React.FC<{ errorType: string }> = ({ errorType }) => {
  const [shouldError, setShouldError] = useState(false);

  if (shouldError) {
    switch (errorType) {
      case 'render':
        throw new Error('Test render error: Component failed to render properly');
      case 'async':
        setTimeout(() => {
          throw new Error('Test async error: Async operation failed');
        }, 100);
        break;
      case 'network':
        throw new Error('Test network error: Failed to fetch data from API');
      case 'validation':
        throw new Error('Test validation error: Invalid data format received');
      default:
        throw new Error('Test generic error: Something went wrong');
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 bg-red-50 border border-red-200 rounded-lg"
    >
      <h3 className="text-lg font-semibold text-red-800 mb-2">
        Error Test: {errorType}
      </h3>
      <p className="text-red-600 mb-4">
        Click the button below to trigger a {errorType} error and test the ErrorBoundary.
      </p>
      <button
        onClick={() => setShouldError(true)}
        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
      >
        Trigger {errorType} Error
      </button>
    </motion.div>
  );
};

// Main test component
const ErrorTestComponent: React.FC = () => {
  const [selectedTest, setSelectedTest] = useState<string | null>(null);

  const errorTests = [
    { type: 'render', label: 'Render Error', description: 'Tests component render failures' },
    { type: 'async', label: 'Async Error', description: 'Tests asynchronous operation failures' },
    { type: 'network', label: 'Network Error', description: 'Tests API/network related errors' },
    { type: 'validation', label: 'Validation Error', description: 'Tests data validation failures' },
    { type: 'generic', label: 'Generic Error', description: 'Tests general error handling' }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-lg p-8"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Error Handling Test Suite
        </h2>
        
        <p className="text-gray-600 mb-8">
          This component allows you to test different error scenarios to ensure the ErrorBoundary 
          is working correctly across the application.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {errorTests.map((test) => (
            <motion.button
              key={test.type}
              onClick={() => setSelectedTest(test.type)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedTest === test.type
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <h3 className="font-semibold text-gray-800 mb-2">{test.label}</h3>
              <p className="text-sm text-gray-600">{test.description}</p>
            </motion.button>
          ))}
        </div>

        {selectedTest && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="border-t pt-6"
          >
            <ErrorBoundary>
              <ErrorTrigger errorType={selectedTest} />
            </ErrorBoundary>
          </motion.div>
        )}

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-800 mb-2">Testing Instructions:</h3>
          <ol className="text-blue-700 text-sm space-y-1">
            <li>1. Select an error type from the buttons above</li>
            <li>2. Click the "Trigger Error" button in the test area</li>
            <li>3. Observe how the ErrorBoundary handles the error</li>
            <li>4. Check the browser console for error logs</li>
            <li>5. Test the "Try Again" functionality in the error fallback</li>
          </ol>
        </div>
      </motion.div>
    </div>
  );
};

export default ErrorTestComponent;