'use client';
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
  velocity: {
    x: number;
    y: number;
  };
  shape: 'circle' | 'square' | 'triangle' | 'star';
}

interface ConfettiAnimationProps {
  isActive: boolean;
  duration?: number;
  intensity?: 'low' | 'medium' | 'high';
  colors?: string[];
  onComplete?: () => void;
}

export const ConfettiAnimation: React.FC<ConfettiAnimationProps> = ({
  isActive,
  duration = 3000,
  intensity = 'high',
  colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
  ],
  onComplete,
}) => {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  const intensityConfig = {
    low: { count: 30, spread: 60 },
    medium: { count: 60, spread: 80 },
    high: { count: 100, spread: 100 }
  };

  const config = intensityConfig[intensity];

  const createConfettiPiece = (index: number): ConfettiPiece => {
    const shapes: ConfettiPiece['shape'][] = ['circle', 'square', 'triangle', 'star'];
    
    return {
      id: index,
      x: Math.random() * window.innerWidth,
      y: -20,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
      rotation: Math.random() * 360,
      velocity: {
        x: (Math.random() - 0.5) * config.spread,
        y: Math.random() * 3 + 2,
      },
      shape: shapes[Math.floor(Math.random() * shapes.length)],
    };
  };

  useEffect(() => {
    if (!isActive) {
      setConfetti([]);
      return;
    }

    // Create initial confetti burst
    const initialConfetti = Array.from({ length: config.count }, (_, i) => 
      createConfettiPiece(i)
    );
    setConfetti(initialConfetti);

    // Add continuous confetti for first second
    const intervals: NodeJS.Timeout[] = [];
    
    for (let i = 0; i < 10; i++) {
      const timeout = setTimeout(() => {
        setConfetti(prev => [
          ...prev,
          ...Array.from({ length: Math.floor(config.count / 10) }, (_, j) => 
            createConfettiPiece(prev.length + j)
          )
        ]);
      }, i * 100);
      intervals.push(timeout);
    }

    // Clean up after duration
    const cleanup = setTimeout(() => {
      setConfetti([]);
      onComplete?.();
    }, duration);

    return () => {
      intervals.forEach(clearTimeout);
      clearTimeout(cleanup);
    };
  }, [isActive, config.count, duration, onComplete]);

  const renderShape = (piece: ConfettiPiece) => {
    const baseStyle = {
      width: piece.size,
      height: piece.size,
      backgroundColor: piece.color,
    };

    switch (piece.shape) {
      case 'circle':
        return (
          <div
            style={{
              ...baseStyle,
              borderRadius: '50%',
            }}
          />
        );
      case 'square':
        return <div style={baseStyle} />;
      case 'triangle':
        return (
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: `${piece.size / 2}px solid transparent`,
              borderRight: `${piece.size / 2}px solid transparent`,
              borderBottom: `${piece.size}px solid ${piece.color}`,
            }}
          />
        );
      case 'star':
        return (
          <div
            style={{
              width: piece.size,
              height: piece.size,
              background: piece.color,
              clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
            }}
          />
        );
      default:
        return <div style={baseStyle} />;
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {confetti.map((piece) => (
          <motion.div
            key={piece.id}
            initial={{
              x: piece.x,
              y: piece.y,
              rotate: piece.rotation,
              opacity: 1,
            }}
            animate={{
              x: piece.x + piece.velocity.x * 10,
              y: window.innerHeight + 100,
              rotate: piece.rotation + 720,
              opacity: [1, 1, 0.8, 0],
            }}
            transition={{
              duration: duration / 1000,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="absolute"
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
            }}
          >
            {renderShape(piece)}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// Fireworks component for extra celebration
export const FireworksAnimation: React.FC<{
  isActive: boolean;
  duration?: number;
  onComplete?: () => void;
}> = ({ isActive, duration = 2000, onComplete }) => {
  const [fireworks, setFireworks] = useState<Array<{
    id: number;
    x: number;
    y: number;
    color: string;
  }>>([]);

  useEffect(() => {
    if (!isActive) {
      setFireworks([]);
      return;
    }

    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFEAA7', '#DDA0DD'];
    const fireworksData = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * (window.innerHeight / 2) + 100,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    setFireworks(fireworksData);

    const cleanup = setTimeout(() => {
      setFireworks([]);
      onComplete?.();
    }, duration);

    return () => clearTimeout(cleanup);
  }, [isActive, duration, onComplete]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      <AnimatePresence>
        {fireworks.map((firework) => (
          <motion.div
            key={firework.id}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: [0, 1, 1.5], opacity: [1, 1, 0] }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute"
            style={{
              left: firework.x,
              top: firework.y,
              width: 100,
              height: 100,
              marginLeft: -50,
              marginTop: -50,
            }}
          >
            {/* Firework burst effect */}
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: 0,
                  y: 0,
                  scale: 0,
                  opacity: 1,
                }}
                animate={{
                  x: Math.cos((i * 30) * Math.PI / 180) * 50,
                  y: Math.sin((i * 30) * Math.PI / 180) * 50,
                  scale: [0, 1, 0],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  delay: i * 0.05,
                }}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  backgroundColor: firework.color,
                  left: '50%',
                  top: '50%',
                  marginLeft: -4,
                  marginTop: -4,
                }}
              />
            ))}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};