'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaShieldAlt, FaClock, FaUsers, FaGift, FaFire, FaCheckCircle, FaTrophy, FaRocket } from 'react-icons/fa';

// Trust Indicators Component
export const TrustIndicators: React.FC = () => {
  const [currentStat, setCurrentStat] = useState(0);
  
  const stats = [
    { value: '99.2%', label: 'Success Rate', icon: FaTrophy, color: 'text-yellow-500' },
    { value: '50,000+', label: 'Visas Approved', icon: FaCheckCircle, color: 'text-green-500' },
    { value: '195+', label: 'Countries Served', icon: FaUsers, color: 'text-blue-500' },
    { value: '24/7', label: 'AI Support', icon: FaRocket, color: 'text-purple-500' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white py-3">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStat}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex items-center gap-3"
            >
              {React.createElement(stats[currentStat].icon, { className: `text-2xl ${stats[currentStat].color}` })}
              <span className="font-bold text-xl">{stats[currentStat].value}</span>
              <span className="opacity-90">{stats[currentStat].label}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// Urgency Banner Component
export const UrgencyBanner: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 }; // Reset
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-4 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/10" />
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex items-center justify-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <FaFire className="text-yellow-300 animate-pulse" />
            <span className="font-bold">LIMITED TIME OFFER</span>
          </div>
          <div className="text-center">
            <div className="text-sm opacity-90">Free Consultation Ends In:</div>
            <div className="flex gap-2 font-mono font-bold text-lg">
              <span className="bg-white/20 px-2 py-1 rounded">{timeLeft.hours.toString().padStart(2, '0')}</span>
              <span>:</span>
              <span className="bg-white/20 px-2 py-1 rounded">{timeLeft.minutes.toString().padStart(2, '0')}</span>
              <span>:</span>
              <span className="bg-white/20 px-2 py-1 rounded">{timeLeft.seconds.toString().padStart(2, '0')}</span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-red-600 px-6 py-2 rounded-full font-bold hover:bg-yellow-100 transition-colors"
          >
            CLAIM NOW
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// Social Proof Component
export const SocialProof: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonials = [
    {
      name: "Sarah Chen",
      country: "🇨🇦 Canada",
      text: "VANHSYA made my Canadian dream come true! Got my PR in just 8 months.",
      rating: 5,
      image: "/images/testimonials/sarah.jpg"
    },
    {
      name: "Ahmed Hassan",
      country: "🇦🇺 Australia",
      text: "Professional service, transparent pricing. Highly recommended!",
      rating: 5,
      image: "/images/testimonials/ahmed.jpg"
    },
    {
      name: "Maria Rodriguez",
      country: "🇬🇧 UK",
      text: "The AI tools saved me months of research. Excellent support team!",
      rating: 5,
      image: "/images/testimonials/maria.jpg"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white py-8 border-t border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Join 50,000+ Successful Immigrants</h3>
          <div className="flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-yellow-400 text-xl" />
            ))}
            <span className="ml-2 text-gray-600">4.9/5 from 12,000+ reviews</span>
          </div>
        </div>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {testimonials[currentTestimonial].name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-gray-900">{testimonials[currentTestimonial].name}</h4>
                <p className="text-gray-600">{testimonials[currentTestimonial].country}</p>
                <div className="flex gap-1">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-sm" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-700 italic text-lg">"{testimonials[currentTestimonial].text}"</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

// Live Activity Feed
export const LiveActivityFeed: React.FC = () => {
  const [activities, setActivities] = useState([
    { name: "John D.", action: "got visa approved for Canada", time: "2 min ago", country: "🇨🇦" },
    { name: "Lisa M.", action: "started eligibility assessment", time: "5 min ago", country: "🇦🇺" },
    { name: "Ahmed K.", action: "booked consultation", time: "8 min ago", country: "🇬🇧" }
  ]);

  useEffect(() => {
    const names = ["Sarah L.", "Mike R.", "Anna P.", "David W.", "Emma S.", "Carlos M."];
    const actions = [
      "got visa approved for",
      "started application for", 
      "booked consultation for",
      "completed assessment for",
      "received offer from"
    ];
    const countries = ["🇨🇦 Canada", "🇦🇺 Australia", "🇬🇧 UK", "🇺🇸 USA", "🇩🇪 Germany"];

    const interval = setInterval(() => {
      const newActivity = {
        name: names[Math.floor(Math.random() * names.length)],
        action: `${actions[Math.floor(Math.random() * actions.length)]} ${countries[Math.floor(Math.random() * countries.length)]}`,
        time: "Just now",
        country: countries[Math.floor(Math.random() * countries.length)].split(' ')[0]
      };

      setActivities(prev => [newActivity, ...prev.slice(0, 2)]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-24 left-6 w-80 bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-40">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
        <span className="font-semibold text-gray-900">Live Activity</span>
      </div>
      <div className="space-y-3">
        <AnimatePresence>
          {activities.map((activity, index) => (
            <motion.div
              key={`${activity.name}-${activity.time}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg"
            >
              <span className="text-lg">{activity.country}</span>
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-semibold">{activity.name}</span> {activity.action}
                </p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Guarantee Badge
export const GuaranteeBadge: React.FC = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full font-semibold shadow-lg"
    >
      <FaShieldAlt className="text-lg" />
      <span>100% Money-Back Guarantee</span>
    </motion.div>
  );
};

// Success Probability Meter
export const SuccessProbabilityMeter: React.FC<{ probability: number }> = ({ probability }) => {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(probability);
    }, 500);
    return () => clearTimeout(timer);
  }, [probability]);

  const getColor = (value: number) => {
    if (value >= 80) return 'from-green-500 to-emerald-600';
    if (value >= 60) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-600';
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
      <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Your Success Probability</h3>
      <div className="relative w-32 h-32 mx-auto">
        <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="50"
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          <motion.circle
            cx="60"
            cy="60"
            r="50"
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={314}
            initial={{ strokeDashoffset: 314 }}
            animate={{ strokeDashoffset: 314 - (314 * animatedValue) / 100 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-3xl font-bold text-gray-900"
          >
            {animatedValue}%
          </motion.span>
        </div>
      </div>
      <p className="text-center text-gray-600 mt-4">
        Based on your profile, you have a <span className="font-bold text-green-600">{probability}%</span> chance of success
      </p>
    </div>
  );
};

// Exit Intent Popup
export const ExitIntentPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setIsVisible(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl p-8 max-w-md w-full relative"
      >
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          ×
        </button>
        
        <div className="text-center">
          <FaGift className="text-6xl text-purple-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Wait! Don't Miss Out!</h2>
          <p className="text-gray-600 mb-6">
            Get your FREE immigration assessment before you leave. 
            This $200 value consultation is completely free for the next 24 hours!
          </p>
          
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-bold"
            >
              Get My FREE Assessment
            </motion.button>
            <button
              onClick={() => setIsVisible(false)}
              className="w-full text-gray-500 hover:text-gray-700"
            >
              No thanks, I'll pay full price later
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default {
  TrustIndicators,
  UrgencyBanner,
  SocialProof,
  LiveActivityFeed,
  GuaranteeBadge,
  SuccessProbabilityMeter,
  ExitIntentPopup
};