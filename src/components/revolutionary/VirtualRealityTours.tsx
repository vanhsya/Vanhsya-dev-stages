'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaPause, FaExpand, FaMapMarkerAlt, FaHome, FaGraduationCap, FaBriefcase } from 'react-icons/fa';

// Virtual Reality Country Tours
export const VirtualRealityTours: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState('canada');
  const [currentTour, setCurrentTour] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const countries = {
    canada: {
      name: '🇨🇦 Canada',
      tours: [
        { id: 'toronto-downtown', name: 'Toronto Downtown', type: 'city', duration: '5 min', thumbnail: '/images/vr/toronto.jpg' },
        { id: 'vancouver-tech', name: 'Vancouver Tech Hub', type: 'work', duration: '7 min', thumbnail: '/images/vr/vancouver.jpg' },
        { id: 'uoft-campus', name: 'University of Toronto', type: 'education', duration: '6 min', thumbnail: '/images/vr/uoft.jpg' },
        { id: 'residential-areas', name: 'Family Neighborhoods', type: 'residential', duration: '8 min', thumbnail: '/images/vr/residential.jpg' }
      ]
    },
    australia: {
      name: '🇦🇺 Australia',
      tours: [
        { id: 'sydney-harbor', name: 'Sydney Harbor District', type: 'city', duration: '6 min', thumbnail: '/images/vr/sydney.jpg' },
        { id: 'melbourne-cbd', name: 'Melbourne CBD', type: 'work', duration: '5 min', thumbnail: '/images/vr/melbourne.jpg' },
        { id: 'unsw-campus', name: 'UNSW Campus Tour', type: 'education', duration: '7 min', thumbnail: '/images/vr/unsw.jpg' },
        { id: 'bondi-lifestyle', name: 'Bondi Beach Lifestyle', type: 'residential', duration: '9 min', thumbnail: '/images/vr/bondi.jpg' }
      ]
    },
    uk: {
      name: '🇬🇧 United Kingdom',
      tours: [
        { id: 'london-city', name: 'London Financial District', type: 'work', duration: '6 min', thumbnail: '/images/vr/london.jpg' },
        { id: 'cambridge-uni', name: 'Cambridge University', type: 'education', duration: '8 min', thumbnail: '/images/vr/cambridge.jpg' },
        { id: 'cotswolds', name: 'Cotswolds Villages', type: 'residential', duration: '7 min', thumbnail: '/images/vr/cotswolds.jpg' },
        { id: 'edinburgh', name: 'Edinburgh Old Town', type: 'city', duration: '5 min', thumbnail: '/images/vr/edinburgh.jpg' }
      ]
    }
  };

  const tourTypes = {
    city: { icon: FaMapMarkerAlt, color: 'text-blue-500', bg: 'bg-blue-100' },
    work: { icon: FaBriefcase, color: 'text-green-500', bg: 'bg-green-100' },
    education: { icon: FaGraduationCap, color: 'text-purple-500', bg: 'bg-purple-100' },
    residential: { icon: FaHome, color: 'text-orange-500', bg: 'bg-orange-100' }
  };

  const handleTourSelect = (tourId: string) => {
    setCurrentTour(tourId);
    setIsPlaying(true);
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <FaPlay className="text-cyan-400" />
            Virtual Reality Country Tours
          </h2>
          <p className="text-xl text-gray-300">Experience your future home before you move - World's first VR immigration platform</p>
        </motion.div>

        {/* Country Selector */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-2 border border-white/20">
            {Object.entries(countries).map(([key, country]) => (
              <button
                key={key}
                onClick={() => setSelectedCountry(key)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  selectedCountry === key
                    ? 'bg-white text-purple-900 shadow-lg'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {country.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tour Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Available Tours</h3>
              <div className="space-y-4">
                {countries[selectedCountry as keyof typeof countries].tours.map((tour) => {
                  const TypeIcon = tourTypes[tour.type as keyof typeof tourTypes].icon;
                  return (
                    <motion.div
                      key={tour.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleTourSelect(tour.id)}
                      className={`p-4 rounded-xl cursor-pointer transition-all border-2 ${
                        currentTour === tour.id
                          ? 'bg-white/20 border-cyan-400'
                          : 'bg-white/5 border-transparent hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-lg ${tourTypes[tour.type as keyof typeof tourTypes].bg}`}>
                          <TypeIcon className={`text-lg ${tourTypes[tour.type as keyof typeof tourTypes].color}`} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">{tour.name}</h4>
                          <p className="text-gray-300 text-sm">{tour.duration}</p>
                        </div>
                      </div>
                      <div className="w-full h-24 bg-gray-700 rounded-lg overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                          <FaPlay className="text-white text-2xl opacity-70" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* VR Player */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="relative aspect-video bg-black rounded-xl overflow-hidden mb-4">
                {currentTour ? (
                  <>
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      poster="/images/vr/placeholder.jpg"
                    >
                      <source src={`/videos/vr/${currentTour}.mp4`} type="video/mp4" />
                    </video>
                    
                    {/* VR Controls Overlay */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <div className="flex items-center gap-4">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={togglePlayPause}
                          className="bg-white/20 backdrop-blur-lg p-4 rounded-full text-white hover:bg-white/30"
                        >
                          {isPlaying ? <FaPause className="text-2xl" /> : <FaPlay className="text-2xl" />}
                        </motion.button>
                        
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="bg-white/20 backdrop-blur-lg p-4 rounded-full text-white hover:bg-white/30"
                        >
                          <FaExpand className="text-xl" />
                        </motion.button>
                        
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="bg-cyan-500/80 backdrop-blur-lg px-6 py-3 rounded-full text-white font-semibold hover:bg-cyan-600/80"
                        >
                          <FaPlay className="inline mr-2" />
                          Enter VR Mode
                        </motion.button>
                      </div>
                    </div>

                    {/* VR Mode Indicator */}
                    <div className="absolute top-4 left-4">
                      <div className="bg-cyan-500/80 backdrop-blur-lg px-3 py-1 rounded-full text-white text-sm font-semibold">
                        360° VR Ready
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full text-white">
                    <div className="text-center">
                      <FaPlay className="text-6xl text-cyan-400 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold mb-2">Select a Virtual Tour</h3>
                      <p className="text-gray-300">Choose from our immersive VR experiences</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Tour Information */}
              {currentTour && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">
                      {countries[selectedCountry as keyof typeof countries].tours.find(t => t.id === currentTour)?.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-white text-sm">Live VR Experience</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-cyan-400">360°</div>
                      <div className="text-sm text-gray-300">Full Immersion</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">4K</div>
                      <div className="text-sm text-gray-300">Ultra HD Quality</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400">Interactive</div>
                      <div className="text-sm text-gray-300">Click to Explore</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* VR Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 text-center">
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaPlay className="text-2xl text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Immersive Experience</h3>
            <p className="text-gray-300">Feel like you're actually there with our 360° VR technology</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaMapMarkerAlt className="text-2xl text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Real Locations</h3>
            <p className="text-gray-300">Explore actual neighborhoods, workplaces, and schools</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 text-center">
            <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaBriefcase className="text-2xl text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Career Insights</h3>
            <p className="text-gray-300">See potential workplaces and understand local job markets</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default VirtualRealityTours;