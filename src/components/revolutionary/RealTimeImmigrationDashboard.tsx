'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGlobe, FaPlane, FaUsers, FaClock, FaFire, FaTrendingUp, FaMapMarkerAlt, FaDollarSign } from 'react-icons/fa';

// Real-time Immigration Data Dashboard
export const RealTimeImmigrationDashboard: React.FC = () => {
  const [liveData, setLiveData] = useState({
    visasProcessedToday: 1247,
    applicationsInProgress: 15632,
    successfulArrivals: 892,
    averageProcessingTime: '6.2 months',
    hotDestinations: [
      { country: '🇨🇦 Canada', applications: 4521, trend: '+12%', color: 'bg-red-500' },
      { country: '🇦🇺 Australia', applications: 3847, trend: '+8%', color: 'bg-blue-500' },
      { country: '🇬🇧 UK', applications: 2963, trend: '+15%', color: 'bg-purple-500' },
      { country: '🇺🇸 USA', applications: 2156, trend: '+5%', color: 'bg-green-500' }
    ],
    recentApprovals: [
      { name: 'Sarah M.', country: '🇨🇦', program: 'Express Entry', time: '2 min ago' },
      { name: 'Ahmed K.', country: '🇦🇺', program: 'Skilled Independent', time: '5 min ago' },
      { name: 'Maria L.', country: '🇬🇧', program: 'Skilled Worker', time: '8 min ago' }
    ]
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => ({
        ...prev,
        visasProcessedToday: prev.visasProcessedToday + Math.floor(Math.random() * 3),
        applicationsInProgress: prev.applicationsInProgress + Math.floor(Math.random() * 5) - 2,
        successfulArrivals: prev.successfulArrivals + Math.floor(Math.random() * 2)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">🌍 Live Immigration Intelligence</h2>
          <p className="text-xl text-gray-300">Real-time data from the global immigration ecosystem</p>
        </motion.div>

        {/* Live Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
          >
            <div className="flex items-center justify-between mb-4">
              <FaPlane className="text-3xl text-blue-400" />
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            </div>
            <div className="text-3xl font-bold mb-2">{liveData.visasProcessedToday.toLocaleString()}</div>
            <div className="text-gray-300">Visas Processed Today</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
          >
            <div className="flex items-center justify-between mb-4">
              <FaUsers className="text-3xl text-purple-400" />
              <FaTrendingUp className="text-green-400" />
            </div>
            <div className="text-3xl font-bold mb-2">{liveData.applicationsInProgress.toLocaleString()}</div>
            <div className="text-gray-300">Applications in Progress</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
          >
            <div className="flex items-center justify-between mb-4">
              <FaGlobe className="text-3xl text-green-400" />
              <FaFire className="text-orange-400 animate-bounce" />
            </div>
            <div className="text-3xl font-bold mb-2">{liveData.successfulArrivals}</div>
            <div className="text-gray-300">Successful Arrivals</div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
          >
            <div className="flex items-center justify-between mb-4">
              <FaClock className="text-3xl text-yellow-400" />
              <div className="text-green-400 text-sm">-15%</div>
            </div>
            <div className="text-3xl font-bold mb-2">{liveData.averageProcessingTime}</div>
            <div className="text-gray-300">Avg Processing Time</div>
          </motion.div>
        </div>

        {/* Hot Destinations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <FaFire className="text-orange-400" />
              Trending Destinations
            </h3>
            <div className="space-y-4">
              {liveData.hotDestinations.map((dest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 ${dest.color} rounded-full animate-pulse`} />
                    <span className="font-semibold">{dest.country}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{dest.applications.toLocaleString()}</div>
                    <div className="text-green-400 text-sm">{dest.trend}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <FaTrendingUp className="text-green-400" />
              Recent Approvals
            </h3>
            <div className="space-y-4">
              <AnimatePresence>
                {liveData.recentApprovals.map((approval, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl"
                  >
                    <div>
                      <div className="font-semibold">{approval.name} → {approval.country}</div>
                      <div className="text-gray-400 text-sm">{approval.program}</div>
                    </div>
                    <div className="text-green-400 text-sm">{approval.time}</div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealTimeImmigrationDashboard;