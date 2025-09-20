'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface GeometricOverlayProps {
  className?: string;
  density?: 'low' | 'medium' | 'high';
  animated?: boolean;
}

const GeometricOverlay: React.FC<GeometricOverlayProps> = ({
  className = '',
  density = 'medium',
  animated = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getDensityConfig = () => {
    switch (density) {
      case 'low':
        return { shapes: 15, maxSize: 60 };
      case 'high':
        return { shapes: 40, maxSize: 30 };
      default:
        return { shapes: 25, maxSize: 45 };
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const config = getDensityConfig();
    const shapes: Array<{
      x: number;
      y: number;
      size: number;
      rotation: number;
      rotationSpeed: number;
      type: 'triangle' | 'diamond' | 'hexagon' | 'line';
      opacity: number;
      color: string;
    }> = [];

    // Initialize shapes
    for (let i = 0; i < config.shapes; i++) {
      shapes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * config.maxSize + 10,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 0.5,
        type: ['triangle', 'diamond', 'hexagon', 'line'][Math.floor(Math.random() * 4)] as any,
        opacity: Math.random() * 0.3 + 0.1,
        color: Math.random() > 0.5 ? 'rgba(147, 51, 234, ' : 'rgba(245, 158, 11, '
      });
    }

    const drawTriangle = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - size / 2);
      ctx.lineTo(x - size / 2, y + size / 2);
      ctx.lineTo(x + size / 2, y + size / 2);
      ctx.closePath();
    };

    const drawDiamond = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - size / 2);
      ctx.lineTo(x + size / 2, y);
      ctx.lineTo(x, y + size / 2);
      ctx.lineTo(x - size / 2, y);
      ctx.closePath();
    };

    const drawHexagon = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const px = x + Math.cos(angle) * size / 2;
        const py = y + Math.sin(angle) * size / 2;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const drawLine = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      ctx.beginPath();
      ctx.moveTo(x - size / 2, y);
      ctx.lineTo(x + size / 2, y);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      shapes.forEach(shape => {
        ctx.save();
        ctx.translate(shape.x, shape.y);
        ctx.rotate((shape.rotation * Math.PI) / 180);
        
        ctx.strokeStyle = shape.color + shape.opacity + ')';
        ctx.fillStyle = shape.color + (shape.opacity * 0.3) + ')';
        ctx.lineWidth = 1;

        switch (shape.type) {
          case 'triangle':
            drawTriangle(ctx, 0, 0, shape.size);
            break;
          case 'diamond':
            drawDiamond(ctx, 0, 0, shape.size);
            break;
          case 'hexagon':
            drawHexagon(ctx, 0, 0, shape.size);
            break;
          case 'line':
            drawLine(ctx, 0, 0, shape.size);
            break;
        }

        if (shape.type !== 'line') {
          ctx.fill();
        }
        ctx.stroke();
        ctx.restore();

        if (animated) {
          shape.rotation += shape.rotationSpeed;
          
          // Drift movement
          shape.x += Math.sin(Date.now() * 0.001 + shape.y * 0.01) * 0.2;
          shape.y += Math.cos(Date.now() * 0.001 + shape.x * 0.01) * 0.1;

          // Wrap around screen
          if (shape.x > canvas.width + 50) shape.x = -50;
          if (shape.x < -50) shape.x = canvas.width + 50;
          if (shape.y > canvas.height + 50) shape.y = -50;
          if (shape.y < -50) shape.y = canvas.height + 50;
        }
      });

      if (animated) {
        requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [density, animated]);

  return (
    <div className={`fixed inset-0 pointer-events-none z-0 ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-40"
        style={{ mixBlendMode: 'screen' }}
      />
      
      {/* Additional CSS-based geometric patterns */}
      <div className="absolute inset-0 bg-crystal-pattern opacity-30" />
      
      {/* Floating geometric elements */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 border border-purple-400/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`circle-${i}`}
            className="absolute w-2 h-2 rounded-full bg-amber-400/40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default GeometricOverlay;