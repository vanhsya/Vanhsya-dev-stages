'use client';

import React, { useEffect, useRef, useState } from 'react';
import CrystalGeometry from './CrystalGeometry';

interface CrystalFieldProps {
  density?: 'low' | 'medium' | 'high';
  interactive?: boolean;
  className?: string;
}

interface Crystal {
  id: string;
  x: number;
  y: number;
  size: 'small' | 'medium' | 'large';
  variant: 'icosahedron' | 'octahedron' | 'cube' | 'pyramid';
  color: 'purple' | 'gold' | 'mixed';
  rotation: number;
  animationDelay: number;
  floatDirection: 'up' | 'down';
}

const CrystalField: React.FC<CrystalFieldProps> = ({
  density = 'medium',
  interactive = true,
  className = ''
}) => {
  const [crystals, setCrystals] = useState<Crystal[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const fieldRef = useRef<HTMLDivElement>(null);

  const densityConfig = {
    low: 8,
    medium: 15,
    high: 25
  };

  const generateCrystals = () => {
    const count = densityConfig[density];
    const newCrystals: Crystal[] = [];

    for (let i = 0; i < count; i++) {
      newCrystals.push({
        id: `crystal-${i}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: ['small', 'medium', 'large'][Math.floor(Math.random() * 3)] as any,
        variant: ['icosahedron', 'octahedron', 'cube', 'pyramid'][Math.floor(Math.random() * 4)] as any,
        color: ['purple', 'gold', 'mixed'][Math.floor(Math.random() * 3)] as any,
        rotation: Math.random() * 360,
        animationDelay: Math.random() * 2000,
        floatDirection: Math.random() > 0.5 ? 'up' : 'down'
      });
    }

    setCrystals(newCrystals);
  };

  useEffect(() => {
    generateCrystals();
  }, [density]);

  useEffect(() => {
    if (!interactive) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (fieldRef.current) {
        const rect = fieldRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100
        });
      }
    };

    const field = fieldRef.current;
    if (field) {
      field.addEventListener('mousemove', handleMouseMove);
      return () => field.removeEventListener('mousemove', handleMouseMove);
    }
  }, [interactive]);

  const calculateCrystalTransform = (crystal: Crystal) => {
    let transform = `translate(${crystal.x}%, ${crystal.y}%) rotate(${crystal.rotation}deg)`;
    
    if (interactive) {
      const distanceX = mousePosition.x - crystal.x;
      const distanceY = mousePosition.y - crystal.y;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
      
      if (distance < 20) {
        const repelStrength = (20 - distance) / 20;
        const repelX = -distanceX * repelStrength * 0.5;
        const repelY = -distanceY * repelStrength * 0.5;
        transform += ` translate(${repelX}px, ${repelY}px) scale(${1 + repelStrength * 0.2})`;
      }
    }
    
    return transform;
  };

  return (
    <div 
      ref={fieldRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{
        background: 'radial-gradient(ellipse at center, rgba(147, 51, 234, 0.1) 0%, transparent 70%)'
      }}
    >
      {/* Ambient particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Crystal field */}
      {crystals.map((crystal) => (
        <div
          key={crystal.id}
          className="absolute transition-all duration-300 ease-out"
          style={{
            transform: calculateCrystalTransform(crystal),
            animationDelay: `${crystal.animationDelay}ms`,
            zIndex: crystal.size === 'large' ? 3 : crystal.size === 'medium' ? 2 : 1
          }}
        >
          <div 
            className={`animate-float-${crystal.floatDirection}`}
            style={{
              animationDuration: `${3 + Math.random() * 2}s`,
              animationDelay: `${crystal.animationDelay}ms`
            }}
          >
            <CrystalGeometry
              size={crystal.size}
              variant={crystal.variant}
              color={crystal.color}
              animated={true}
              className="drop-shadow-lg"
            />
          </div>
        </div>
      ))}

      {/* Interactive glow effect */}
      {interactive && (
        <div
          className="absolute w-32 h-32 bg-gradient-radial from-purple-400/20 via-purple-600/10 to-transparent 
            rounded-full pointer-events-none transition-all duration-300 ease-out"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: 'translate(-50%, -50%)',
            opacity: mousePosition.x > 0 || mousePosition.y > 0 ? 1 : 0
          }}
        />
      )}

      {/* Connecting lines between nearby crystals */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
        {crystals.map((crystal, i) => 
          crystals.slice(i + 1).map((otherCrystal, j) => {
            const distance = Math.sqrt(
              Math.pow(crystal.x - otherCrystal.x, 2) + 
              Math.pow(crystal.y - otherCrystal.y, 2)
            );
            
            if (distance < 25) {
              return (
                <line
                  key={`connection-${i}-${j}`}
                  x1={`${crystal.x}%`}
                  y1={`${crystal.y}%`}
                  x2={`${otherCrystal.x}%`}
                  y2={`${otherCrystal.y}%`}
                  stroke="rgba(147, 51, 234, 0.2)"
                  strokeWidth="1"
                  className="animate-pulse"
                />
              );
            }
            return null;
          })
        )}
      </svg>
    </div>
  );
};

export default CrystalField;