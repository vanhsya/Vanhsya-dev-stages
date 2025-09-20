'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Image, 
  ImageOff, 
  Loader, 
  RefreshCw, 
  Download, 
  Eye, 
  EyeOff, 
  Maximize, 
  Minimize, 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  RotateCcw, 
  Crop, 
  Filter, 
  Palette, 
  Sparkles, 
  Star, 
  Heart, 
  Award, 
  Trophy, 
  Crown, 
  Gem, 
  Zap, 
  Rocket, 
  Target, 
  Globe, 
  Plane, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Home, 
  Users, 
  Shield, 
  Lock, 
  Unlock, 
  Check, 
  X, 
  Plus, 
  Minus, 
  ArrowRight, 
  ArrowLeft, 
  ChevronRight, 
  ChevronLeft, 
  ChevronUp, 
  ChevronDown, 
  MoreHorizontal, 
  Settings, 
  Info, 
  AlertCircle, 
  CheckCircle, 
  XCircle, 
  Bell, 
  BellOff, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  Search, 
  Calendar, 
  Clock, 
  Mail, 
  Phone, 
  MessageCircle, 
  Video, 
  Camera, 
  Mic, 
  Share2, 
  Link, 
  Copy, 
  ExternalLink, 
  Upload, 
  FileText, 
  File, 
  Folder, 
  Archive, 
  Package, 
  Box, 
  ShoppingCart, 
  ShoppingBag, 
  Store, 
  Building, 
  Building2, 
  Factory, 
  Warehouse, 
  Car, 
  Truck, 
  Bus, 
  Train, 
  Ship, 
  Bike, 
  Footprints, 
  Earth, 
  Sun, 
  Moon, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  Umbrella, 
  Thermometer, 
  Wind, 
  Sunrise, 
  Sunset, 
  Mountain, 
  Trees, 
  Flower, 
  Leaf, 
  Apple, 
  Cherry, 
  Grape, 
  Banana, 
  Carrot, 
  Wheat, 
  Coffee, 
  Wine, 
  Beer, 
  Milk, 
  Egg, 
  Fish, 
  Beef, 
  Pizza, 
  Cake, 
  Cookie, 
  IceCream, 
  Candy, 
  Donut, 
  Popcorn, 
  Sandwich, 
  Salad, 
  Soup, 
  Utensils, 
  ChefHat, 
  CookingPot, 
  Refrigerator, 
  Microwave, 
  Scale, 
  Timer, 
  AlarmClock, 
  Watch, 
  Hourglass, 
  History, 
  SkipBack, 
  SkipForward, 
  FastForward, 
  Rewind, 
  Repeat, 
  Shuffle, 
  Volume, 
  Volume1, 
  MicOff, 
  CameraOff, 
  VideoOff, 
  ImageOff as ImageOffIcon, 
  Film, 
  Clapperboard, 
  Music, 
  Radio, 
  Podcast, 
  Headphones, 
  Speaker, 
  Megaphone, 
  AlertTriangle, 
  HelpCircle, 
  MinusCircle, 
  PlusCircle, 
  PlayCircle, 
  PauseCircle, 
  StopCircle, 
  Square, 
  Circle, 
  Triangle, 
  Hexagon, 
  Octagon, 
  Pentagon
} from 'lucide-react';

interface OptimizedImageProps {
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fallbackType?: 'immigration' | 'travel' | 'business' | 'education' | 'family' | 'generic';
  quality?: 'low' | 'medium' | 'high' | 'ultra';
  lazy?: boolean;
  placeholder?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}

interface SVGImageProps {
  type: string;
  width: number;
  height: number;
  className?: string;
}

const SVGImage: React.FC<SVGImageProps> = ({ type, width, height, className = '' }) => {
  const generateImmigrationSVG = () => (
    <svg width={width} height={height} viewBox="0 0 400 300" className={className}>
      <defs>
        <linearGradient id="immigrationGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#93C5FD" />
        </linearGradient>
      </defs>
      
      {/* Sky Background */}
      <rect width="400" height="200" fill="url(#skyGrad)" />
      
      {/* Clouds */}
      <ellipse cx="80" cy="60" rx="25" ry="15" fill="white" opacity="0.8" />
      <ellipse cx="95" cy="55" rx="30" ry="18" fill="white" opacity="0.8" />
      <ellipse cx="320" cy="80" rx="20" ry="12" fill="white" opacity="0.7" />
      
      {/* Airplane */}
      <g transform="translate(200,70)">
        <ellipse cx="0" cy="0" rx="40" ry="8" fill="#E5E7EB" />
        <rect x="-35" y="-2" width="70" height="4" fill="#9CA3AF" />
        <polygon points="-40,0 -50,-8 -45,-8 -35,-2" fill="#6B7280" />
        <rect x="35" y="-1" width="8" height="2" fill="#EF4444" />
      </g>
      
      {/* Ground */}
      <rect y="200" width="400" height="100" fill="#10B981" />
      
      {/* Buildings/Cityscape */}
      <rect x="50" y="120" width="40" height="80" fill="url(#immigrationGrad)" />
      <rect x="100" y="140" width="35" height="60" fill="url(#immigrationGrad)" opacity="0.8" />
      <rect x="150" y="100" width="50" height="100" fill="url(#immigrationGrad)" />
      <rect x="220" y="130" width="30" height="70" fill="url(#immigrationGrad)" opacity="0.9" />
      <rect x="270" y="110" width="45" height="90" fill="url(#immigrationGrad)" />
      <rect x="330" y="150" width="35" height="50" fill="url(#immigrationGrad)" opacity="0.7" />
      
      {/* Windows */}
      {[...Array(20)].map((_, i) => (
        <rect
          key={i}
          x={60 + (i % 5) * 50 + Math.random() * 10}
          y={130 + Math.floor(i / 5) * 15}
          width="6"
          height="8"
          fill="#FEF3C7"
          opacity={Math.random() > 0.3 ? 1 : 0.3}
        />
      ))}
      
      {/* Globe/Earth */}
      <circle cx="350" cy="50" r="25" fill="#3B82F6" opacity="0.8" />
      <path d="M 330 50 Q 340 40 350 50 Q 360 40 370 50" stroke="white" strokeWidth="2" fill="none" />
      <path d="M 335 55 Q 345 45 355 55 Q 365 45 375 55" stroke="white" strokeWidth="1.5" fill="none" />
      
      {/* Passport/Document */}
      <rect x="20" y="220" width="25" height="35" fill="#DC2626" rx="2" />
      <rect x="22" y="225" width="21" height="3" fill="#FEF2F2" />
      <rect x="22" y="230" width="15" height="2" fill="#FEF2F2" />
      <rect x="22" y="235" width="18" height="2" fill="#FEF2F2" />
      
      {/* Success Checkmark */}
      <circle cx="370" cy="250" r="15" fill="#10B981" />
      <path d="M 363 250 L 368 255 L 377 245" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const generateTravelSVG = () => (
    <svg width={width} height={height} viewBox="0 0 400 300" className={className}>
      <defs>
        <linearGradient id="travelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
      </defs>
      
      {/* Sky */}
      <rect width="400" height="200" fill="url(#travelGrad)" />
      
      {/* Sun */}
      <circle cx="350" cy="50" r="30" fill="url(#sunGrad)" />
      
      {/* Mountains */}
      <polygon points="0,150 80,80 160,150" fill="#6B7280" />
      <polygon points="120,150 200,60 280,150" fill="#9CA3AF" />
      <polygon points="240,150 320,90 400,150" fill="#6B7280" />
      
      {/* Snow caps */}
      <polygon points="160,90 200,60 240,90" fill="white" />
      <polygon points="280,110 320,90 360,110" fill="white" />
      
      {/* Ocean/Water */}
      <rect y="150" width="400" height="150" fill="#0EA5E9" />
      
      {/* Waves */}
      <path d="M 0 160 Q 50 150 100 160 Q 150 170 200 160 Q 250 150 300 160 Q 350 170 400 160" 
            stroke="white" strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M 0 170 Q 40 165 80 170 Q 120 175 160 170 Q 200 165 240 170 Q 280 175 320 170 Q 360 165 400 170" 
            stroke="white" strokeWidth="1.5" fill="none" opacity="0.4" />
      
      {/* Cruise Ship */}
      <g transform="translate(200,180)">
        <rect x="-40" y="-10" width="80" height="20" fill="white" rx="5" />
        <rect x="-35" y="-25" width="70" height="15" fill="#EF4444" rx="3" />
        <rect x="-30" y="-35" width="20" height="10" fill="white" />
        <rect x="-5" y="-35" width="15" height="10" fill="white" />
        <rect x="15" y="-35" width="20" height="10" fill="white" />
        <rect x="-2" y="-45" width="4" height="10" fill="#374151" />
        <circle cx="0" cy="-47" r="2" fill="#EF4444" />
      </g>
      
      {/* Tropical Island */}
      <ellipse cx="100" cy="200" rx="60" ry="20" fill="#10B981" />
      <circle cx="80" cy="190" r="8" fill="#065F46" />
      <circle cx="90" cy="185" r="10" fill="#065F46" />
      <circle cx="105" cy="188" r="9" fill="#065F46" />
      <circle cx="120" cy="192" r="7" fill="#065F46" />
      
      {/* Palm Trees */}
      <rect x="98" y="180" width="4" height="20" fill="#92400E" />
      <ellipse cx="100" cy="175" rx="12" ry="8" fill="#10B981" />
      <ellipse cx="100" cy="170" rx="10" ry="6" fill="#10B981" />
      
      {/* Airplane Trail */}
      <g transform="translate(320,40)">
        <polygon points="0,0 -20,-5 -15,-2 -15,2 -20,5" fill="#E5E7EB" />
        <path d="M -20 0 L -80 0" stroke="white" strokeWidth="2" strokeDasharray="5,5" opacity="0.7" />
      </g>
      
      {/* Luggage */}
      <rect x="20" y="220" width="30" height="40" fill="#7C2D12" rx="3" />
      <rect x="22" y="222" width="26" height="36" fill="#A3A3A3" rx="2" />
      <rect x="32" y="215" width="8" height="5" fill="#374151" rx="2" />
      <circle cx="28" cy="265" r="4" fill="#374151" />
      <circle cx="42" cy="265" r="4" fill="#374151" />
    </svg>
  );

  const generateBusinessSVG = () => (
    <svg width={width} height={height} viewBox="0 0 400 300" className={className}>
      <defs>
        <linearGradient id="businessGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1F2937" />
          <stop offset="50%" stopColor="#374151" />
          <stop offset="100%" stopColor="#4B5563" />
        </linearGradient>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="url(#businessGrad)" />
      
      {/* City Skyline */}
      <rect x="0" y="100" width="60" height="200" fill="#1F2937" />
      <rect x="70" y="80" width="50" height="220" fill="#374151" />
      <rect x="130" y="60" width="70" height="240" fill="#1F2937" />
      <rect x="210" y="90" width="45" height="210" fill="#374151" />
      <rect x="265" y="70" width="55" height="230" fill="#1F2937" />
      <rect x="330" y="110" width="40" height="190" fill="#374151" />
      <rect x="380" y="95" width="20" height="205" fill="#1F2937" />
      
      {/* Building Windows */}
      {[...Array(50)].map((_, i) => {
        const buildingIndex = Math.floor(i / 10);
        const windowInBuilding = i % 10;
        const x = 10 + buildingIndex * 65 + (windowInBuilding % 3) * 15;
        const y = 120 + Math.floor(windowInBuilding / 3) * 20;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="8"
            height="12"
            fill={Math.random() > 0.4 ? "#FCD34D" : "#374151"}
            opacity={Math.random() > 0.2 ? 1 : 0.3}
          />
        );
      })}
      
      {/* Business Person Silhouette */}
      <g transform="translate(200,180)">
        <circle cx="0" cy="-30" r="15" fill="#F3F4F6" />
        <rect x="-12" y="-15" width="24" height="40" fill="#1F2937" rx="3" />
        <rect x="-10" y="-10" width="20" height="35" fill="#F3F4F6" />
        <rect x="-8" y="-5" width="16" height="5" fill="#EF4444" />
        <rect x="-15" y="-5" width="8" height="25" fill="#1F2937" />
        <rect x="7" y="-5" width="8" height="25" fill="#1F2937" />
        <rect x="-8" y="25" width="6" height="20" fill="#1F2937" />
        <rect x="2" y="25" width="6" height="20" fill="#1F2937" />
      </g>
      
      {/* Briefcase */}
      <rect x="230" y="200" width="25" height="18" fill="#7C2D12" rx="2" />
      <rect x="232" y="202" width="21" height="14" fill="#A3A3A3" rx="1" />
      <rect x="240" y="195" width="5" height="5" fill="#374151" rx="1" />
      
      {/* Chart/Graph */}
      <rect x="50" y="50" width="80" height="60" fill="white" opacity="0.9" rx="5" />
      <polyline points="60,100 70,85 80,90 90,75 100,80 110,65 120,70" 
                stroke="#10B981" strokeWidth="3" fill="none" />
      <rect x="60" y="95" width="4" height="10" fill="#3B82F6" />
      <rect x="70" y="90" width="4" height="15" fill="#3B82F6" />
      <rect x="80" y="85" width="4" height="20" fill="#3B82F6" />
      <rect x="90" y="80" width="4" height="25" fill="#3B82F6" />
      <rect x="100" y="88" width="4" height="17" fill="#3B82F6" />
      <rect x="110" y="75" width="4" height="30" fill="#3B82F6" />
      
      {/* Dollar Signs */}
      <text x="320" y="50" fill="url(#goldGrad)" fontSize="24" fontWeight="bold">$</text>
      <text x="340" y="40" fill="url(#goldGrad)" fontSize="18" fontWeight="bold">$</text>
      <text x="360" y="60" fill="url(#goldGrad)" fontSize="20" fontWeight="bold">$</text>
      
      {/* Success Arrow */}
      <g transform="translate(300,150)">
        <polygon points="0,0 -10,10 -5,10 -5,25 5,25 5,10 10,10" fill="#10B981" />
        <circle cx="0" cy="-10" r="8" fill="#10B981" />
        <path d="M -3 -10 L 0 -7 L 3 -13" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );

  const generateEducationSVG = () => (
    <svg width={width} height={height} viewBox="0 0 400 300" className={className}>
      <defs>
        <linearGradient id="educationGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="50%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
        <linearGradient id="bookGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="#F8FAFC" />
      
      {/* University Building */}
      <rect x="100" y="100" width="200" height="150" fill="url(#educationGrad)" />
      <polygon points="90,100 200,50 310,100" fill="#1F2937" />
      
      {/* Columns */}
      <rect x="120" y="120" width="15" height="130" fill="white" />
      <rect x="150" y="120" width="15" height="130" fill="white" />
      <rect x="180" y="120" width="15" height="130" fill="white" />
      <rect x="210" y="120" width="15" height="130" fill="white" />
      <rect x="240" y="120" width="15" height="130" fill="white" />
      <rect x="270" y="120" width="15" height="130" fill="white" />
      
      {/* Entrance */}
      <rect x="180" y="200" width="40" height="50" fill="#1F2937" />
      <rect x="185" y="205" width="30" height="40" fill="white" />
      
      {/* Windows */}
      <rect x="110" y="130" width="20" height="25" fill="white" />
      <rect x="140" y="130" width="20" height="25" fill="white" />
      <rect x="240" y="130" width="20" height="25" fill="white" />
      <rect x="270" y="130" width="20" height="25" fill="white" />
      
      {/* Flag */}
      <rect x="195" y="60" width="3" height="40" fill="#374151" />
      <rect x="198" y="65" width="25" height="15" fill="#EF4444" />
      
      {/* Books Stack */}
      <g transform="translate(50,200)">
        <rect x="0" y="0" width="40" height="8" fill="url(#bookGrad)" />
        <rect x="2" y="-8" width="36" height="8" fill="#3B82F6" />
        <rect x="1" y="-16" width="38" height="8" fill="#10B981" />
        <rect x="3" y="-24" width="34" height="8" fill="#F59E0B" />
      </g>
      
      {/* Graduation Cap */}
      <g transform="translate(320,180)">
        <rect x="-20" y="0" width="40" height="4" fill="#1F2937" />
        <polygon points="-25,0 25,0 20,-8 -20,-8" fill="#1F2937" />
        <rect x="20" y="-4" width="3" height="15" fill="#374151" />
        <circle cx="23" cy="11" r="3" fill="#FCD34D" />
      </g>
      
      {/* Students */}
      <g transform="translate(150,220)">
        <circle cx="0" cy="0" r="8" fill="#F3F4F6" />
        <rect x="-6" y="8" width="12" height="20" fill="#3B82F6" />
        <rect x="-4" y="28" width="3" height="12" fill="#1F2937" />
        <rect x="1" y="28" width="3" height="12" fill="#1F2937" />
      </g>
      
      <g transform="translate(180,225)">
        <circle cx="0" cy="0" r="7" fill="#F3F4F6" />
        <rect x="-5" y="7" width="10" height="18" fill="#EF4444" />
        <rect x="-3" y="25" width="2" height="10" fill="#1F2937" />
        <rect x="1" y="25" width="2" height="10" fill="#1F2937" />
      </g>
      
      <g transform="translate(220,222)">
        <circle cx="0" cy="0" r="8" fill="#F3F4F6" />
        <rect x="-6" y="8" width="12" height="20" fill="#10B981" />
        <rect x="-4" y="28" width="3" height="12" fill="#1F2937" />
        <rect x="1" y="28" width="3" height="12" fill="#1F2937" />
      </g>
      
      {/* Knowledge Symbols */}
      <text x="30" y="50" fill="#7C3AED" fontSize="20" fontWeight="bold">∑</text>
      <text x="350" y="60" fill="#7C3AED" fontSize="18" fontWeight="bold">π</text>
      <text x="370" y="40" fill="#7C3AED" fontSize="16" fontWeight="bold">∞</text>
      
      {/* Diploma */}
      <g transform="translate(320,220)">
        <rect x="0" y="0" width="25" height="18" fill="white" stroke="#D1D5DB" strokeWidth="1" />
        <rect x="2" y="2" width="21" height="2" fill="#7C3AED" />
        <rect x="2" y="6" width="15" height="1" fill="#9CA3AF" />
        <rect x="2" y="9" width="18" height="1" fill="#9CA3AF" />
        <rect x="2" y="12" width="12" height="1" fill="#9CA3AF" />
        <circle cx="30" cy="9" r="3" fill="#FCD34D" />
      </g>
    </svg>
  );

  const generateFamilySVG = () => (
    <svg width={width} height={height} viewBox="0 0 400 300" className={className}>
      <defs>
        <linearGradient id="familyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="50%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
        <radialGradient id="heartGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#DC2626" />
        </radialGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="#FEF3C7" />
      
      {/* House */}
      <rect x="150" y="150" width="100" height="80" fill="#7C2D12" />
      <polygon points="140,150 200,100 260,150" fill="#DC2626" />
      <rect x="170" y="180" width="20" height="30" fill="#374151" />
      <rect x="200" y="170" width="15" height="15" fill="#60A5FA" />
      <rect x="220" y="170" width="15" height="15" fill="#60A5FA" />
      <rect x="200" y="190" width="15" height="15" fill="#60A5FA" />
      <rect x="220" y="190" width="15" height="15" fill="#60A5FA" />
      
      {/* Chimney */}
      <rect x="220" y="110" width="15" height="40" fill="#7C2D12" />
      <ellipse cx="227" cy="105" rx="8" ry="4" fill="#9CA3AF" opacity="0.7" />
      <ellipse cx="230" cy="100" rx="6" ry="3" fill="#9CA3AF" opacity="0.5" />
      <ellipse cx="233" cy="95" rx="4" ry="2" fill="#9CA3AF" opacity="0.3" />
      
      {/* Family Members */}
      {/* Father */}
      <g transform="translate(120,200)">
        <circle cx="0" cy="0" r="12" fill="#F3F4F6" />
        <rect x="-8" y="12" width="16" height="25" fill="#1F2937" />
        <rect x="-6" y="15" width="12" height="20" fill="#3B82F6" />
        <rect x="-5" y="37" width="4" height="15" fill="#1F2937" />
        <rect x="1" y="37" width="4" height="15" fill="#1F2937" />
        <rect x="-12" y="20" width="8" height="15" fill="#1F2937" />
        <rect x="4" y="20" width="8" height="15" fill="#1F2937" />
      </g>
      
      {/* Mother */}
      <g transform="translate(90,205)">
        <circle cx="0" cy="0" r="10" fill="#F3F4F6" />
        <rect x="-7" y="10" width="14" height="22" fill="#EC4899" />
        <rect x="-9" y="15" width="18" height="17" fill="#F472B6" />
        <rect x="-4" y="32" width="3" height="12" fill="#1F2937" />
        <rect x="1" y="32" width="3" height="12" fill="#1F2937" />
        <rect x="-10" y="18" width="6" height="12" fill="#EC4899" />
        <rect x="4" y="18" width="6" height="12" fill="#EC4899" />
      </g>
      
      {/* Child 1 */}
      <g transform="translate(280,215)">
        <circle cx="0" cy="0" r="8" fill="#F3F4F6" />
        <rect x="-5" y="8" width="10" height="18" fill="#10B981" />
        <rect x="-3" y="26" width="2" height="10" fill="#1F2937" />
        <rect x="1" y="26" width="2" height="10" fill="#1F2937" />
        <rect x="-7" y="12" width="4" height="10" fill="#10B981" />
        <rect x="3" y="12" width="4" height="10" fill="#10B981" />
      </g>
      
      {/* Child 2 */}
      <g transform="translate(310,218)">
        <circle cx="0" cy="0" r="7" fill="#F3F4F6" />
        <rect x="-4" y="7" width="8" height="15" fill="#F59E0B" />
        <rect x="-2" y="22" width="2" height="8" fill="#1F2937" />
        <rect x="0" y="22" width="2" height="8" fill="#1F2937" />
        <rect x="-6" y="10" width="3" height="8" fill="#F59E0B" />
        <rect x="3" y="10" width="3" height="8" fill="#F59E0B" />
      </g>
      
      {/* Hearts */}
      <g transform="translate(200,50)">
        <path d="M 0 8 C -8 0, -16 0, -16 8 C -16 16, 0 24, 0 24 C 0 24, 16 16, 16 8 C 16 0, 8 0, 0 8 Z" 
              fill="url(#heartGrad)" />
      </g>
      
      <g transform="translate(50,80)">
        <path d="M 0 6 C -6 0, -12 0, -12 6 C -12 12, 0 18, 0 18 C 0 18, 12 12, 12 6 C 12 0, 6 0, 0 6 Z" 
              fill="url(#heartGrad)" opacity="0.7" />
      </g>
      
      <g transform="translate(350,90)">
        <path d="M 0 4 C -4 0, -8 0, -8 4 C -8 8, 0 12, 0 12 C 0 12, 8 8, 8 4 C 8 0, 4 0, 0 4 Z" 
              fill="url(#heartGrad)" opacity="0.8" />
      </g>
      
      {/* Garden/Flowers */}
      <ellipse cx="80" cy="250" rx="30" ry="10" fill="#10B981" />
      <circle cx="70" cy="245" r="4" fill="#EF4444" />
      <circle cx="80" cy="242" r="5" fill="#F59E0B" />
      <circle cx="90" cy="246" r="4" fill="#EC4899" />
      <rect x="69" y="245" width="1" height="8" fill="#065F46" />
      <rect x="79" y="242" width="1" height="11" fill="#065F46" />
      <rect x="89" y="246" width="1" height="7" fill="#065F46" />
      
      {/* Sun */}
      <circle cx="350" cy="50" r="20" fill="#FCD34D" />
      <g transform="translate(350,50)">
        {[...Array(8)].map((_, i) => (
          <rect
            key={i}
            x="-1"
            y="-30"
            width="2"
            height="8"
            fill="#F59E0B"
            transform={`rotate(${i * 45})`}
          />
        ))}
      </g>
      
      {/* Connecting Path */}
      <path d="M 120 230 Q 200 240 280 230" stroke="#D1D5DB" strokeWidth="3" fill="none" strokeDasharray="5,5" />
    </svg>
  );

  const generateGenericSVG = () => (
    <svg width={width} height={height} viewBox="0 0 400 300" className={className}>
      <defs>
        <linearGradient id="genericGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect width="400" height="300" fill="url(#genericGrad)" />
      
      {/* Abstract Shapes */}
      <circle cx="100" cy="80" r="40" fill="white" opacity="0.2" />
      <circle cx="300" cy="120" r="60" fill="white" opacity="0.1" />
      <circle cx="200" cy="200" r="80" fill="white" opacity="0.15" />
      
      {/* Geometric Pattern */}
      <polygon points="50,150 100,100 150,150 100,200" fill="white" opacity="0.3" />
      <polygon points="250,100 300,50 350,100 300,150" fill="white" opacity="0.25" />
      
      {/* Connecting Lines */}
      <path d="M 100 150 L 200 150 L 300 100" stroke="white" strokeWidth="3" opacity="0.4" fill="none" />
      <path d="M 150 200 L 250 180 L 350 160" stroke="white" strokeWidth="2" opacity="0.3" fill="none" />
      
      {/* Central Icon */}
      <circle cx="200" cy="150" r="30" fill="white" opacity="0.9" />
      <polygon points="200,130 210,145 200,160 190,145" fill="url(#genericGrad)" />
    </svg>
  );

  switch (type) {
    case 'immigration': return generateImmigrationSVG();
    case 'travel': return generateTravelSVG();
    case 'business': return generateBusinessSVG();
    case 'education': return generateEducationSVG();
    case 'family': return generateFamilySVG();
    default: return generateGenericSVG();
  }
};

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width = 400,
  height = 300,
  className = '',
  fallbackType = 'generic',
  quality = 'high',
  lazy = true,
  placeholder = true,
  onLoad,
  onError
}) => {
  const [imageState, setImageState] = useState<'loading' | 'loaded' | 'error' | 'fallback'>('loading');
  const [showControls, setShowControls] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!src) {
      setImageState('fallback');
      return;
    }

    const img = new (window as any).Image();
    img.onload = () => {
      setImageState('loaded');
      onLoad?.();
    };
    img.onerror = () => {
      setImageState('error');
      onError?.();
      // Fallback to SVG after error
      setTimeout(() => setImageState('fallback'), 1000);
    };
    img.src = src;
  }, [src, onLoad, onError]);

  const getQualityClass = (): React.CSSProperties => {
    switch (quality) {
      case 'ultra': return { imageRendering: 'crisp-edges' as any };
      case 'high': return { imageRendering: 'auto' };
      case 'medium': return { imageRendering: 'auto' };
      case 'low': return { imageRendering: 'pixelated' as any };
      default: return { imageRendering: 'auto' };
    }
  };

  const handleDownload = () => {
    if (imageState === 'fallback') {
      // For SVG, we can create a download link
      const svgElement = document.querySelector(`[data-image-id="${alt}"] svg`);
      if (svgElement) {
        const svgData = new XMLSerializer().serializeToString(svgElement);
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const svgUrl = URL.createObjectURL(svgBlob);
        const downloadLink = document.createElement('a');
        downloadLink.href = svgUrl;
        downloadLink.download = `${alt.replace(/\s+/g, '_')}.svg`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(svgUrl);
      }
    } else if (src) {
      const downloadLink = document.createElement('a');
      downloadLink.href = src;
      downloadLink.download = `${alt.replace(/\s+/g, '_')}.jpg`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  return (
    <div 
      className={`relative group overflow-hidden rounded-lg ${className}`}
      style={{ width, height }}
      data-image-id={alt}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Loading State */}
      {imageState === 'loading' && placeholder && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <Loader className="w-8 h-8 text-gray-500 animate-spin" />
            <span className="text-gray-500 text-sm">Loading image...</span>
          </div>
        </div>
      )}

      {/* Error State */}
      {imageState === 'error' && (
        <div className="absolute inset-0 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <ImageOff className="w-8 h-8 text-red-500" />
            <span className="text-red-600 text-sm">Failed to load</span>
            <button
              onClick={() => setImageState('fallback')}
              className="text-red-600 text-xs underline hover:no-underline"
            >
              Use fallback
            </button>
          </div>
        </div>
      )}

      {/* Loaded Image */}
      {imageState === 'loaded' && src && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={lazy ? 'lazy' : 'eager'}
          className={`w-full h-full object-cover transition-all duration-300 ${className}`}
          style={getQualityClass()}
        />
      )}

      {/* SVG Fallback */}
      {imageState === 'fallback' && (
        <div className="w-full h-full">
          <SVGImage
            type={fallbackType}
            width={width}
            height={height}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Image Controls Overlay */}
      {showControls && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 flex items-center justify-center"
        >
          <div className="flex gap-2">
            <button
              onClick={handleDownload}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30 transition-all duration-200"
              title="Download image"
              aria-label="Download image"
            >
              <Download className="w-4 h-4" />
            </button>
            
            {imageState === 'loaded' && (
              <button
                onClick={() => setImageState('fallback')}
                className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30 transition-all duration-200"
                title="Switch to SVG version"
                aria-label="Switch to SVG version"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}
            
            {imageState === 'fallback' && src && (
              <button
                onClick={() => setImageState('loading')}
                className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30 transition-all duration-200"
                title="Try loading original image"
                aria-label="Try loading original image"
              >
                <Image className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* Quality Badge */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <div className={`px-2 py-1 rounded text-xs font-medium ${
          imageState === 'fallback' 
            ? 'bg-green-500/80 text-white' 
            : quality === 'ultra' 
              ? 'bg-purple-500/80 text-white'
              : quality === 'high'
                ? 'bg-blue-500/80 text-white'
                : quality === 'medium'
                  ? 'bg-yellow-500/80 text-white'
                  : 'bg-gray-500/80 text-white'
        }`}>
          {imageState === 'fallback' ? 'SVG' : quality.toUpperCase()}
        </div>
      </div>

      {/* Loading Progress */}
      {imageState === 'loading' && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
        </div>
      )}
    </div>
  );
};

export default OptimizedImage;