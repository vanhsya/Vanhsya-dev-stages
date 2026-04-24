'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Image as ImageIcon, 
  Download, 
  RefreshCw, 
  Settings, 
  Zap, 
  Eye, 
  EyeOff,
  Maximize,
  Minimize,
  Palette,
  Layers,
  Filter,
  Sparkles,
  Camera,
  Globe,
  Users,
  Building,
  Plane,
  GraduationCap,
  Heart,
  Star,
  Award,
  Shield,
  Clock,
  MapPin,
  Briefcase
} from 'lucide-react';
import { logger } from '@/lib/services/logger';

interface ImageOptimizerProps {
  className?: string;
  fallbackType?: 'immigration' | 'travel' | 'business' | 'education' | 'family' | 'default';
  width?: number;
  height?: number;
  quality?: 'low' | 'medium' | 'high' | 'ultra';
  showControls?: boolean;
}

interface OptimizationSettings {
  quality: 'low' | 'medium' | 'high' | 'ultra';
  format: 'svg' | 'webp' | 'png';
  compression: number;
  lazyLoad: boolean;
  responsive: boolean;
}

const generateSVGImage = (type: string, width: number, height: number): string => {
  const colors = {
    immigration: ['#3B82F6', '#1E40AF', '#60A5FA'],
    travel: ['#10B981', '#059669', '#34D399'],
    business: ['#8B5CF6', '#7C3AED', '#A78BFA'],
    education: ['#F59E0B', '#D97706', '#FBBF24'],
    family: ['#EF4444', '#DC2626', '#F87171'],
    default: ['#6B7280', '#4B5563', '#9CA3AF']
  };

  const typeColors = colors[type as keyof typeof colors] || colors.default;
  const [primary, secondary, accent] = typeColors;

  const icons = {
    immigration: `<path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z" fill="${primary}"/>`,
    travel: `<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" fill="${primary}"/>`,
    business: `<path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" stroke="${primary}" stroke-width="2" fill="none"/>`,
    education: `<path d="M22 10v6M2 10l10-5 10 5-10 5z" stroke="${primary}" stroke-width="2" fill="none"/>`,
    family: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="${primary}" stroke-width="2" fill="none"/>`,
    default: `<circle cx="12" cy="12" r="10" fill="${primary}"/>`
  };

  const icon = icons[type as keyof typeof icons] || icons.default;

  return `
    <svg width="${width}" height="${height}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${primary};stop-opacity:0.1" />
          <stop offset="50%" style="stop-color:${secondary};stop-opacity:0.05" />
          <stop offset="100%" style="stop-color:${accent};stop-opacity:0.1" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg-gradient)" rx="8"/>
      <g transform="translate(${width/2 - 12}, ${height/2 - 12})" filter="url(#glow)">
        ${icon}
      </g>
      <text x="50%" y="85%" text-anchor="middle" fill="${primary}" font-family="Arial, sans-serif" font-size="12" font-weight="600">
        ${type.charAt(0).toUpperCase() + type.slice(1)}
      </text>
    </svg>
  `.trim();
};

export default function ImageOptimizer({
  className = '',
  fallbackType = 'default',
  width = 400,
  height = 300,
  quality = 'high',
  showControls = true
}: ImageOptimizerProps) {
  const [settings, setSettings] = useState<OptimizationSettings>({
    quality,
    format: 'svg',
    compression: 85,
    lazyLoad: true,
    responsive: true
  });

  const [currentImage, setCurrentImage] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [downloadCount, setDownloadCount] = useState(0);

  const generateImage = useCallback(async () => {
    setIsLoading(true);
    
    try {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const svgContent = generateSVGImage(fallbackType, width, height);
      const svgBlob = new Blob([svgContent], { type: 'image/svg+xml' });
      const svgUrl = URL.createObjectURL(svgBlob);
      
      setCurrentImage(svgUrl);
    } catch (error) {
      logger.error('Failed to generate image', 'image-optimizer', { error: error as Error });
    } finally {
      setIsLoading(false);
    }
  }, [fallbackType, width, height]);

  useEffect(() => {
    generateImage();
    
    return () => {
      if (currentImage) {
        URL.revokeObjectURL(currentImage);
      }
    };
  }, [generateImage]);

  const handleDownload = () => {
    if (currentImage) {
      const link = document.createElement('a');
      link.href = currentImage;
      link.download = `vanhsya-${fallbackType}-image.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadCount(prev => prev + 1);
    }
  };

  const handleSettingsChange = (key: keyof OptimizationSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const qualitySettings = {
    low: { compression: 60, description: 'Fast loading, smaller file size' },
    medium: { compression: 75, description: 'Balanced quality and size' },
    high: { compression: 85, description: 'High quality, larger file size' },
    ultra: { compression: 95, description: 'Maximum quality, largest file size' }
  };

  return (
    <div className={`relative bg-white rounded-xl shadow-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <ImageIcon className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Image Optimizer</h3>
            <p className="text-sm text-gray-600">High-quality SVG generation</p>
          </div>
        </div>
        
        {showControls && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-lg bg-white/50 hover:bg-white/80 transition-colors"
              title="Settings"
            >
              <Settings className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 rounded-lg bg-white/50 hover:bg-white/80 transition-colors"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? (
                <Minimize className="w-4 h-4 text-gray-600" />
              ) : (
                <Maximize className="w-4 h-4 text-gray-600" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-b bg-gray-50"
          >
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quality
                  </label>
                  <select
                    value={settings.quality}
                    onChange={(e) => handleSettingsChange('quality', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    title="Select image quality level"
                    aria-label="Image quality selection"
                  >
                    {Object.entries(qualitySettings).map(([key, { description }]) => (
                      <option key={key} value={key}>
                        {key.charAt(0).toUpperCase() + key.slice(1)} - {description}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Format
                  </label>
                  <select
                    value={settings.format}
                    onChange={(e) => handleSettingsChange('format', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    title="Select image format"
                    aria-label="Image format selection"
                  >
                    <option value="svg">SVG (Vector)</option>
                    <option value="webp">WebP (Modern)</option>
                    <option value="png">PNG (Compatible)</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.lazyLoad}
                    onChange={(e) => handleSettingsChange('lazyLoad', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Lazy Loading</span>
                </label>
                
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.responsive}
                    onChange={(e) => handleSettingsChange('responsive', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Responsive</span>
                </label>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Display */}
      <div className={`relative ${isFullscreen ? 'fixed inset-0 z-50 bg-black/90 flex items-center justify-center' : 'p-6'}`}>
        <div className={`relative ${isFullscreen ? 'max-w-4xl max-h-4xl' : ''}`}>
          {isLoading ? (
            <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
              <div className="text-center">
                <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-2" />
                <p className="text-gray-600">Generating optimized image...</p>
              </div>
            </div>
          ) : currentImage ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative group"
            >
              <img
                src={currentImage}
                alt={`${fallbackType} illustration`}
                className={`w-full h-auto rounded-lg shadow-md ${settings.responsive ? 'max-w-full' : ''}`}
                style={{ 
                  width: isFullscreen ? 'auto' : width,
                  height: isFullscreen ? 'auto' : height,
                  maxWidth: isFullscreen ? '90vw' : '100%',
                  maxHeight: isFullscreen ? '90vh' : '100%'
                }}
                loading={settings.lazyLoad ? 'lazy' : 'eager'}
              />
              
              {/* Overlay Controls */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDownload}
                    className="p-3 bg-white/90 hover:bg-white rounded-full shadow-lg transition-all transform hover:scale-105"
                    title="Download Image"
                  >
                    <Download className="w-5 h-5 text-gray-700" />
                  </button>
                  <button
                    onClick={generateImage}
                    className="p-3 bg-white/90 hover:bg-white rounded-full shadow-lg transition-all transform hover:scale-105"
                    title="Regenerate Image"
                  >
                    <RefreshCw className="w-5 h-5 text-gray-700" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
              <div className="text-center">
                <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">No image generated</p>
                <button
                  onClick={generateImage}
                  className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Generate Image
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Stats */}
      {showControls && (
        <div className="px-4 py-3 bg-gray-50 border-t flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Zap className="w-4 h-4" />
              {settings.format.toUpperCase()}
            </span>
            <span className="flex items-center gap-1">
              <Palette className="w-4 h-4" />
              {settings.quality}
            </span>
            <span className="flex items-center gap-1">
              <Layers className="w-4 h-4" />
              Vector
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            {downloadCount > 0 && (
              <span className="flex items-center gap-1 text-green-600">
                <Download className="w-4 h-4" />
                {downloadCount}
              </span>
            )}
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
              Optimized
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
