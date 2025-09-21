'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCamera, FaUpload, FaCheckCircle, FaExclamationTriangle, FaTimes, FaRobot, FaEye, FaLanguage } from 'react-icons/fa';

interface DocumentAnalysis {
  id: string;
  filename: string;
  type: string;
  status: 'analyzing' | 'approved' | 'rejected' | 'needs_attention';
  confidence: number;
  issues: string[];
  suggestions: string[];
  extractedData: Record<string, any>;
}

// AI-Powered Document Analyzer
export const AIDocumentAnalyzer: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentAnalysis[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const documentTypes = [
    { type: 'passport', name: 'Passport', icon: '📘', confidence: 98 },
    { type: 'diploma', name: 'Educational Certificate', icon: '🎓', confidence: 95 },
    { type: 'experience', name: 'Work Experience Letter', icon: '💼', confidence: 92 },
    { type: 'ielts', name: 'IELTS/Language Test', icon: '🗣️', confidence: 97 },
    { type: 'bank', name: 'Bank Statement', icon: '🏦', confidence: 94 }
  ];

  const handleFileUpload = async (files: FileList | null) => {
    if (!files) return;

    setIsAnalyzing(true);
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const newDoc: DocumentAnalysis = {
        id: Date.now().toString() + i,
        filename: file.name,
        type: 'analyzing',
        status: 'analyzing',
        confidence: 0,
        issues: [],
        suggestions: [],
        extractedData: {}
      };

      setDocuments(prev => [...prev, newDoc]);

      // Simulate AI analysis
      setTimeout(() => {
        const analysisResult = simulateAIAnalysis(file);
        setDocuments(prev => 
          prev.map(doc => 
            doc.id === newDoc.id ? { ...doc, ...analysisResult } : doc
          )
        );
      }, 2000 + i * 500);
    }

    setTimeout(() => setIsAnalyzing(false), 3000);
  };

  const simulateAIAnalysis = (file: File): Partial<DocumentAnalysis> => {
    const randomType = documentTypes[Math.floor(Math.random() * documentTypes.length)];
    const confidence = randomType.confidence + Math.random() * 5 - 2.5;
    
    const issues = [];
    const suggestions = [];
    let status: DocumentAnalysis['status'] = 'approved';

    if (confidence < 90) {
      status = 'needs_attention';
      issues.push('Image quality could be improved');
      suggestions.push('Please provide a clearer scan or photo');
    }

    if (Math.random() > 0.8) {
      issues.push('Some text is partially obscured');
      suggestions.push('Ensure all text is clearly visible');
      status = 'needs_attention';
    }

    return {
      type: randomType.type,
      status,
      confidence: Math.round(confidence),
      issues,
      suggestions,
      extractedData: {
        documentType: randomType.name,
        issueDate: '2023-01-15',
        expiryDate: '2028-01-15',
        issuingAuthority: 'Government Authority',
        documentNumber: 'DOC123456789'
      }
    };
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const getStatusColor = (status: DocumentAnalysis['status']) => {
    switch (status) {
      case 'approved': return 'text-green-500 bg-green-100';
      case 'rejected': return 'text-red-500 bg-red-100';
      case 'needs_attention': return 'text-yellow-500 bg-yellow-100';
      default: return 'text-blue-500 bg-blue-100';
    }
  };

  const getStatusIcon = (status: DocumentAnalysis['status']) => {
    switch (status) {
      case 'approved': return <FaCheckCircle />;
      case 'rejected': return <FaTimes />;
      case 'needs_attention': return <FaExclamationTriangle />;
      default: return <FaRobot className="animate-spin" />;
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <FaRobot className="text-cyan-400" />
            AI Document Analyzer
          </h2>
          <p className="text-xl text-gray-300">Upload your documents and get instant AI-powered analysis and verification</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Area */}
          <div className="space-y-6">
            <div
              className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
                dragActive 
                  ? 'border-cyan-400 bg-cyan-400/10' 
                  : 'border-gray-600 hover:border-gray-500'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="space-y-4">
                <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto">
                  <FaUpload className="text-3xl text-cyan-400" />
                </div>
                
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-2">Drop your documents here</h3>
                  <p className="text-gray-300 mb-4">or click to browse files</p>
                  
                  <div className="flex gap-4 justify-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
                    >
                      <FaUpload />
                      Upload Files
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => cameraInputRef.current?.click()}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
                    >
                      <FaCamera />
                      Take Photo
                    </motion.button>
                  </div>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf"
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
              />
              
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
              />
            </div>

            {/* AI Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-3 mb-2">
                  <FaEye className="text-cyan-400" />
                  <span className="text-white font-semibold">OCR Recognition</span>
                </div>
                <p className="text-gray-300 text-sm">Extract text from any document with 99.5% accuracy</p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-3 mb-2">
                  <FaLanguage className="text-green-400" />
                  <span className="text-white font-semibold">Multi-Language</span>
                </div>
                <p className="text-gray-300 text-sm">Support for 50+ languages and document types</p>
              </div>
            </div>
          </div>

          {/* Analysis Results */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6">Analysis Results</h3>
            
            {documents.length === 0 ? (
              <div className="text-center py-12">
                <FaRobot className="text-6xl text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">Upload documents to see AI analysis results</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <AnimatePresence>
                  {documents.map((doc) => (
                    <motion.div
                      key={doc.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-white/5 rounded-xl p-4 border border-white/10"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">
                            {documentTypes.find(t => t.type === doc.type)?.icon || '📄'}
                          </span>
                          <div>
                            <h4 className="text-white font-semibold">{doc.filename}</h4>
                            <p className="text-gray-400 text-sm">
                              {documentTypes.find(t => t.type === doc.type)?.name || 'Unknown Document'}
                            </p>
                          </div>
                        </div>
                        
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${getStatusColor(doc.status)}`}>
                          {getStatusIcon(doc.status)}
                          <span className="text-sm font-semibold capitalize">
                            {doc.status.replace('_', ' ')}
                          </span>
                        </div>
                      </div>

                      {doc.status !== 'analyzing' && (
                        <>
                          <div className="mb-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-gray-300 text-sm">Confidence Score</span>
                              <span className="text-white font-semibold">{doc.confidence}%</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <motion.div
                                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${doc.confidence}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                              />
                            </div>
                          </div>

                          {doc.issues.length > 0 && (
                            <div className="mb-3">
                              <h5 className="text-yellow-400 font-semibold text-sm mb-2">Issues Found:</h5>
                              <ul className="text-gray-300 text-sm space-y-1">
                                {doc.issues.map((issue, index) => (
                                  <li key={index} className="flex items-center gap-2">
                                    <FaExclamationTriangle className="text-yellow-400 text-xs" />
                                    {issue}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {doc.suggestions.length > 0 && (
                            <div>
                              <h5 className="text-cyan-400 font-semibold text-sm mb-2">Suggestions:</h5>
                              <ul className="text-gray-300 text-sm space-y-1">
                                {doc.suggestions.map((suggestion, index) => (
                                  <li key={index} className="flex items-center gap-2">
                                    <FaCheckCircle className="text-cyan-400 text-xs" />
                                    {suggestion}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        {/* Processing Stats */}
        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
          >
            <div className="flex items-center justify-center gap-4 text-white">
              <FaRobot className="text-3xl text-cyan-400 animate-spin" />
              <div>
                <h3 className="text-xl font-bold">AI Analysis in Progress</h3>
                <p className="text-gray-300">Processing your documents with advanced machine learning...</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AIDocumentAnalyzer;