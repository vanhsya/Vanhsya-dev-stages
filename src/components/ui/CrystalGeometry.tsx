'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CrystalProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'icosahedron' | 'octahedron' | 'cube' | 'pyramid';
  color?: 'purple' | 'gold' | 'mixed';
  animated?: boolean;
  className?: string;
}

const CrystalGeometry: React.FC<CrystalProps> = ({
  size = 'medium',
  variant = 'icosahedron',
  color = 'purple',
  animated = true,
  className = ''
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const crystalRef = useRef<HTMLDivElement>(null);

  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24',
    large: 'w-32 h-32'
  };

  const colorClasses = {
    purple: 'from-purple-400/30 via-purple-600/40 to-purple-800/50',
    gold: 'from-amber-300/30 via-yellow-500/40 to-orange-600/50',
    mixed: 'from-purple-400/30 via-amber-400/40 to-purple-600/50'
  };

  const renderIcosahedron = () => (
    <div className="relative w-full h-full transform-gpu">
      {/* Main crystal body */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} 
        backdrop-blur-sm border border-white/20 rounded-lg transform rotate-12 
        ${animated ? 'animate-pulse' : ''} transition-all duration-700
        ${isHovered ? 'scale-110 rotate-45' : ''}`}>
        
        {/* Inner geometric patterns */}
        <div className="absolute inset-2 border border-white/10 rounded transform rotate-45"></div>
        <div className="absolute inset-4 border border-white/5 rounded transform -rotate-12"></div>
        
        {/* Highlight edges */}
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="absolute top-0 left-0 w-0.5 h-full bg-gradient-to-b from-white/40 via-transparent to-white/20"></div>
        <div className="absolute top-0 right-0 w-0.5 h-full bg-gradient-to-b from-white/30 via-transparent to-white/10"></div>
      </div>
      
      {/* Floating particles */}
      {animated && (
        <>
          <div className="absolute -top-2 -left-2 w-1 h-1 bg-white/60 rounded-full animate-bounce delay-100"></div>
          <div className="absolute -top-1 -right-3 w-0.5 h-0.5 bg-purple-300/80 rounded-full animate-bounce delay-300"></div>
          <div className="absolute -bottom-2 -right-1 w-1.5 h-1.5 bg-amber-400/60 rounded-full animate-bounce delay-500"></div>
        </>
      )}
    </div>
  );

  const renderOctahedron = () => (
    <div className="relative w-full h-full transform-gpu">
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} 
        backdrop-blur-sm border border-white/20 transform rotate-45 
        ${animated ? 'animate-spin' : ''} transition-all duration-1000
        ${isHovered ? 'scale-105 -rotate-45' : ''}`}
        style={{
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
        }}>
        
        <div className="absolute inset-3 border border-white/15 transform -rotate-45"
          style={{
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
          }}></div>
      </div>
    </div>
  );

  const renderCube = () => (
    <div className="relative w-full h-full transform-gpu perspective-1000">
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} 
        backdrop-blur-sm border border-white/20 transform rotateX-12 rotateY-12
        ${animated ? 'animate-pulse' : ''} transition-all duration-700
        ${isHovered ? 'scale-110 rotateX-45 rotateY-45' : ''}`}>
        
        {/* Cube faces */}
        <div className="absolute inset-0 border border-white/10"></div>
        <div className="absolute inset-1 border border-white/5 transform translate-x-1 translate-y-1"></div>
        
        {/* Edge highlights */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-white/50 via-transparent to-white/30"></div>
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-white/40 via-transparent to-white/20"></div>
      </div>
    </div>
  );

  const renderPyramid = () => (
    <div className="relative w-full h-full transform-gpu">
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} 
        backdrop-blur-sm border border-white/20 transform rotate-12
        ${animated ? 'animate-bounce' : ''} transition-all duration-700
        ${isHovered ? 'scale-110 rotate-180' : ''}`}
        style={{
          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
        }}>
        
        <div className="absolute inset-2 border border-white/15 transform -rotate-6"
          style={{
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
          }}></div>
        
        {/* Apex highlight */}
        <div className="absolute top-0 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1 
          bg-white/60 rounded-full blur-sm"></div>
      </div>
    </div>
  );

  const renderCrystal = () => {
    switch (variant) {
      case 'octahedron':
        return renderOctahedron();
      case 'cube':
        return renderCube();
      case 'pyramid':
        return renderPyramid();
      default:
        return renderIcosahedron();
    }
  };

  return (
    <div 
      ref={crystalRef}
      className={`${sizeClasses[size]} ${className} cursor-pointer select-none`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        filter: 'drop-shadow(0 4px 12px rgba(147, 51, 234, 0.3))',
        transform: animated ? 'translateZ(0)' : 'none'
      }}
    >
      {renderCrystal()}
      
      {/* Glow effect */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-radial from-purple-400/20 via-transparent to-transparent 
          rounded-full scale-150 animate-pulse"></div>
      )}
    </div>
  );
};

export default CrystalGeometry;