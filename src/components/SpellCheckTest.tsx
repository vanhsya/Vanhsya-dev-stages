'use client';

import React, { useState } from 'react';
import { SpellCheckInput } from './SpellCheckInput';
import { terminologyValidator } from '../utils/terminologyValidator';

export const SpellCheckTest: React.FC = () => {
  const [testText, setTestText] = useState('');
  const [results, setResults] = useState<any>(null);

  const testCases = [
    {
      title: 'Immigration Terminology Test',
      text: 'I need help with my visa application for express entry. My IELTS score is good and I have a high CRS score. I also need information about PNP and LMIA requirements for permanent residence in Canada.'
    },
    {
      title: 'Business Terminology Test', 
      text: 'Welcome to vanhsya immigration services. We offer AI consultation for your immigration needs. Please review our terms of service and privacy policy before booking a consultation.'
    },
    {
      title: 'Mixed Spelling and Terminology Test',
      text: 'I recieved information about my visa app. The ielts test results were good but I need help with my pr application. Can you provide ai consultation services?'
    },
    {
      title: 'Technical Terminology Test',
      text: 'Our api provides ui/ux features for better user experience. The system integrates with various immigration databases.'
    }
  ];

  const runTest = (text: string) => {
    setTestText(text);
    const validationResults = terminologyValidator.validateText(text);
    const stats = terminologyValidator.getValidationStats(text);
    setResults({ validationResults, stats });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Spell Check & Terminology Validation Test
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Test Input
            </label>
            <SpellCheckInput
              value={testText}
              onChange={setTestText}
              placeholder="Enter text to test spell checking and terminology validation..."
              multiline={true}
              rows={4}
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testCases.map((testCase, index) => (
              <button
                key={index}
                onClick={() => runTest(testCase.text)}
                className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <h3 className="font-medium text-gray-800 mb-2">{testCase.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-3">{testCase.text}</p>
              </button>
            ))}
          </div>

          {results && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-800 mb-3">Validation Results</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-white p-3 rounded border">
                  <h4 className="font-medium text-sm text-gray-700 mb-2">Statistics</h4>
                  <div className="space-y-1 text-sm">
                    <div>Total Issues: <span className="font-medium">{results.stats.totalIssues}</span></div>
                    <div>Errors: <span className="font-medium text-red-600">{results.stats.errorCount}</span></div>
                    <div>Warnings: <span className="font-medium text-yellow-600">{results.stats.warningCount}</span></div>
                    <div>Suggestions: <span className="font-medium text-blue-600">{results.stats.suggestionCount}</span></div>
                  </div>
                </div>

                <div className="bg-white p-3 rounded border">
                  <h4 className="font-medium text-sm text-gray-700 mb-2">Categories</h4>
                  <div className="space-y-1 text-sm">
                    {Object.entries(results.stats.categoryCounts).map(([category, count]) => (
                      <div key={category}>
                        {category}: <span className="font-medium">{count as number}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {results.validationResults.length > 0 && (
                <div className="bg-white p-3 rounded border">
                  <h4 className="font-medium text-sm text-gray-700 mb-2">Issues Found</h4>
                  <div className="space-y-2">
                    {results.validationResults.map((result: any, index: number) => (
                      <div key={index} className="flex items-start space-x-2 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          result.rule.severity === 'error' ? 'bg-red-100 text-red-800' :
                          result.rule.severity === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {result.rule.severity}
                        </span>
                        <div className="flex-1">
                          <div>
                            <span className="font-medium">"{result.word}"</span> → 
                            <span className="text-green-600 font-medium"> "{result.suggestion}"</span>
                          </div>
                          <div className="text-gray-600 text-xs">
                            Category: {result.rule.category}
                            {result.rule.explanation && ` • ${result.rule.explanation}`}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpellCheckTest;