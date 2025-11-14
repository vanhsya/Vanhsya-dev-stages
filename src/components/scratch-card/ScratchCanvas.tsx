'use client';
import React, { useRef, useEffect, useState, useCallback } from 'react';

interface ScratchCanvasProps {
  width: number;
  height: number;
  scratchColor?: string;
  brushSize?: number;
  onScratchProgress?: (percentage: number) => void;
  onScratchComplete?: () => void;
  completionThreshold?: number;
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export const ScratchCanvas: React.FC<ScratchCanvasProps> = ({
  width,
  height,
  scratchColor = '#C0C0C0',
  brushSize = 40,
  onScratchProgress,
  onScratchComplete,
  completionThreshold = 70,
  children,
  disabled = false,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScratching, setIsScratching] = useState(false);
  const [scratchPercentage, setScratchPercentage] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [lastPoint, setLastPoint] = useState<{ x: number; y: number } | null>(null);

  // Initialize canvas with scratch surface
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = width;
    canvas.height = height;

    // Create gradient scratch surface
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, scratchColor);
    gradient.addColorStop(0.5, '#E0E0E0');
    gradient.addColorStop(1, scratchColor);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Add texture pattern
    ctx.globalCompositeOperation = 'multiply';
    for (let i = 0; i < width; i += 4) {
      for (let j = 0; j < height; j += 4) {
        if (Math.random() > 0.7) {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
          ctx.fillRect(i, j, 2, 2);
        }
      }
    }

    // Add shine effect
    ctx.globalCompositeOperation = 'overlay';
    const shineGradient = ctx.createLinearGradient(0, 0, width, 0);
    shineGradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
    shineGradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.3)');
    shineGradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.1)');
    shineGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.fillStyle = shineGradient;
    ctx.fillRect(0, 0, width, height);

    // Reset composite operation
    ctx.globalCompositeOperation = 'source-over';
  }, [width, height, scratchColor]);

  // Calculate scratch percentage
  const calculateScratchPercentage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;

    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;

    const imageData = ctx.getImageData(0, 0, width, height);
    const pixels = imageData.data;
    let transparentPixels = 0;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 128) {
        transparentPixels++;
      }
    }

    const percentage = (transparentPixels / (width * height)) * 100;
    return Math.min(percentage, 100);
  }, [width, height]);

  // Scratch function with smooth curves
  const scratch = useCallback((x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || disabled || isCompleted) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (lastPoint) {
      // Create smooth curve between points
      ctx.lineWidth = brushSize;
      ctx.beginPath();
      ctx.moveTo(lastPoint.x, lastPoint.y);
      
      // Use quadratic curve for smoother scratching
      const midX = (lastPoint.x + x) / 2;
      const midY = (lastPoint.y + y) / 2;
      ctx.quadraticCurveTo(lastPoint.x, lastPoint.y, midX, midY);
      ctx.stroke();

      // Add additional circles for better coverage
      ctx.beginPath();
      ctx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Initial scratch point
      ctx.beginPath();
      ctx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
      ctx.fill();
    }

    setLastPoint({ x, y });

    // Calculate and update progress
    const percentage = calculateScratchPercentage();
    setScratchPercentage(percentage);
    onScratchProgress?.(percentage);

    // Check completion
    if (percentage >= completionThreshold && !isCompleted) {
      setIsCompleted(true);
      onScratchComplete?.(
      );
      
      // Reveal entire surface with animation
      setTimeout(() => {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, 1)';
        ctx.fillRect(0, 0, width, height);
      }, 500);
    }
  }, [brushSize, disabled, isCompleted, lastPoint, calculateScratchPercentage, onScratchProgress, completionThreshold, onScratchComplete, width, height]);

  // Get coordinates relative to canvas
  const getCoordinates = useCallback((event: MouseEvent | TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ('touches' in event) {
      const touch = event.touches[0] || event.changedTouches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      };
    } else {
      return {
        x: (event.clientX - rect.left) * scaleX,
        y: (event.clientY - rect.top) * scaleY,
      };
    }
  }, []);

  // Mouse events
  const handleMouseDown = useCallback((event: React.MouseEvent) => {
    if (disabled || isCompleted) return;
    
    event.preventDefault();
    setIsScratching(true);
    const coords = getCoordinates(event.nativeEvent);
    if (coords) {
      setLastPoint(null);
      scratch(coords.x, coords.y);
    }
  }, [disabled, isCompleted, getCoordinates, scratch]);

  const handleMouseMove = useCallback((event: React.MouseEvent) => {
    if (!isScratching || disabled || isCompleted) return;
    
    event.preventDefault();
    const coords = getCoordinates(event.nativeEvent);
    if (coords) {
      scratch(coords.x, coords.y);
    }
  }, [isScratching, disabled, isCompleted, getCoordinates, scratch]);

  const handleMouseUp = useCallback(() => {
    setIsScratching(false);
    setLastPoint(null);
  }, []);

  // Touch events
  const handleTouchStart = useCallback((event: React.TouchEvent) => {
    if (disabled || isCompleted) return;
    
    event.preventDefault();
    setIsScratching(true);
    const coords = getCoordinates(event.nativeEvent);
    if (coords) {
      setLastPoint(null);
      scratch(coords.x, coords.y);
    }
  }, [disabled, isCompleted, getCoordinates, scratch]);

  const handleTouchMove = useCallback((event: React.TouchEvent) => {
    if (!isScratching || disabled || isCompleted) return;
    
    event.preventDefault();
    const coords = getCoordinates(event.nativeEvent);
    if (coords) {
      scratch(coords.x, coords.y);
    }
  }, [isScratching, disabled, isCompleted, getCoordinates, scratch]);

  const handleTouchEnd = useCallback(() => {
    setIsScratching(false);
    setLastPoint(null);
  }, []);

  // Global mouse events for smooth dragging
  useEffect(() => {
    const handleGlobalMouseMove = (event: MouseEvent) => {
      if (!isScratching || disabled || isCompleted) return;
      
      const coords = getCoordinates(event);
      if (coords) {
        scratch(coords.x, coords.y);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsScratching(false);
      setLastPoint(null);
    };

    if (isScratching) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isScratching, disabled, isCompleted, getCoordinates, scratch]);

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      {/* Background content */}
      <div className="absolute inset-0 z-0">
        {children}
      </div>
      
      {/* Scratch canvas */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 z-10 ${disabled ? 'cursor-not-allowed' : 'cursor-crosshair'}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ 
          touchAction: 'none',
          userSelect: 'none',
          WebkitUserSelect: 'none',
        }}
      />
      
      {/* Progress indicator */}
      {scratchPercentage > 0 && scratchPercentage < completionThreshold && (
        <div className="absolute top-2 right-2 z-20 bg-black/50 text-white px-2 py-1 rounded text-sm">
          {Math.round(scratchPercentage)}%
        </div>
      )}
    </div>
  );
};