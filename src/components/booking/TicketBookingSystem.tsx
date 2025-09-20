'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { 
  Plane, 
  Hotel, 
  MapPin, 
  Calendar, 
  Users, 
  Search, 
  Filter, 
  Star, 
  Clock, 
  CreditCard, 
  Shield, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft, 
  Heart, 
  Share2, 
  Info, 
  Wifi, 
  Coffee, 
  Car, 
  Utensils, 
  Briefcase, 
  Globe, 
  Zap, 
  Award, 
  TrendingUp, 
  DollarSign, 
  Percent, 
  Gift, 
  Sparkles, 
  Camera, 
  Mountain, 
  Waves, 
  TreePine, 
  Building2, 
  Compass, 
  Route,
  CalendarDays,
  UserCheck,
  Ticket,
  Navigation,
  Phone,
  Mail,
  MessageCircle
} from 'lucide-react';

interface BookingOption {
  id: string;
  type: 'flight' | 'hotel' | 'tour' | 'package';
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  features: string[];
  duration?: string;
  location: string;
  availability: 'available' | 'limited' | 'sold-out';
  discount?: number;
  tags: string[];
}

interface SearchFilters {
  type: 'all' | 'flight' | 'hotel' | 'tour' | 'package';
  priceRange: [number, number];
  rating: number;
  location: string;
  dateRange: [Date | null, Date | null];
  guests: number;
}

const TicketBookingSystem: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'search' | 'results' | 'booking' | 'confirmation'>('search');
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    type: 'all',
    priceRange: [0, 5000],
    rating: 0,
    location: '',
    dateRange: [null, null],
    guests: 1
  });
  const [selectedBooking, setSelectedBooking] = useState<BookingOption | null>(null);
  const [bookingOptions, setBookingOptions] = useState<BookingOption[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Mock booking data
  useEffect(() => {
    setBookingOptions([
      {
        id: '1',
        type: 'flight',
        title: 'Premium Flight to Dubai',
        description: 'Direct flight with premium amenities and excellent service',
        price: 899,
        originalPrice: 1299,
        rating: 4.8,
        reviews: 2847,
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop',
        features: ['Business Class', 'Free WiFi', 'Meals Included', 'Extra Legroom'],
        duration: '8h 30m',
        location: 'Dubai, UAE',
        availability: 'available',
        discount: 31,
        tags: ['Popular', 'Best Value']
      },
      {
        id: '2',
        type: 'hotel',
        title: 'Luxury Resort & Spa',
        description: '5-star beachfront resort with world-class amenities',
        price: 450,
        originalPrice: 650,
        rating: 4.9,
        reviews: 1523,
        image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop',
        features: ['Ocean View', 'Spa Access', 'Pool', 'Free Breakfast'],
        duration: '3 nights',
        location: 'Maldives',
        availability: 'limited',
        discount: 31,
        tags: ['Luxury', 'Romantic']
      },
      {
        id: '3',
        type: 'tour',
        title: 'European Heritage Tour',
        description: 'Explore historic cities and cultural landmarks across Europe',
        price: 2299,
        originalPrice: 2899,
        rating: 4.7,
        reviews: 892,
        image: 'https://images.unsplash.com/photo-1520986606214-8b456906c813?w=800&h=600&fit=crop',
        features: ['Expert Guide', 'All Meals', 'Transportation', 'Museum Tickets'],
        duration: '14 days',
        location: 'Europe',
        availability: 'available',
        discount: 21,
        tags: ['Cultural', 'Group Tour']
      },
      {
        id: '4',
        type: 'package',
        title: 'Complete Bali Experience',
        description: 'All-inclusive package with flights, hotels, and activities',
        price: 1899,
        originalPrice: 2499,
        rating: 4.6,
        reviews: 1247,
        image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop',
        features: ['Round-trip Flights', '5-star Hotel', 'Daily Tours', 'All Meals'],
        duration: '7 days',
        location: 'Bali, Indonesia',
        availability: 'available',
        discount: 24,
        tags: ['All-Inclusive', 'Adventure']
      },
      {
        id: '5',
        type: 'flight',
        title: 'Business Class to Tokyo',
        description: 'Premium business class experience with Japanese hospitality',
        price: 3299,
        originalPrice: 4199,
        rating: 4.9,
        reviews: 1876,
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop',
        features: ['Lie-flat Seats', 'Premium Dining', 'Lounge Access', 'Priority Boarding'],
        duration: '12h 45m',
        location: 'Tokyo, Japan',
        availability: 'limited',
        discount: 21,
        tags: ['Premium', 'Business']
      },
      {
        id: '6',
        type: 'hotel',
        title: 'Mountain Lodge Retreat',
        description: 'Cozy mountain lodge with stunning alpine views',
        price: 280,
        originalPrice: 380,
        rating: 4.5,
        reviews: 634,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
        features: ['Mountain View', 'Fireplace', 'Hiking Trails', 'Spa Services'],
        duration: '2 nights',
        location: 'Swiss Alps',
        availability: 'available',
        discount: 26,
        tags: ['Nature', 'Peaceful']
      }
    ]);
  }, []);

  const handleSearch = () => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedTab('results');
      setIsLoading(false);
    }, 1500);
  };

  const handleBooking = (option: BookingOption) => {
    setSelectedBooking(option);
    setSelectedTab('booking');
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'flight': return <Plane className="w-5 h-5" />;
      case 'hotel': return <Hotel className="w-5 h-5" />;
      case 'tour': return <Camera className="w-5 h-5" />;
      case 'package': return <Gift className="w-5 h-5" />;
      default: return <Compass className="w-5 h-5" />;
    }
  };

  const filteredOptions = bookingOptions.filter(option => {
    if (searchFilters.type !== 'all' && option.type !== searchFilters.type) return false;
    if (option.price < searchFilters.priceRange[0] || option.price > searchFilters.priceRange[1]) return false;
    if (option.rating < searchFilters.rating) return false;
    if (searchFilters.location && !option.location.toLowerCase().includes(searchFilters.location.toLowerCase())) return false;
    return true;
  });

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-indigo-400 to-blue-500 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-blue-400/30">
            <Ticket className="w-5 h-5 text-blue-400" />
            <span className="text-blue-200 font-semibold">🎫 Integrated Booking Platform</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Ticket Booking System
            </span>
          </h2>
          
          <p className="text-xl text-blue-200 max-w-4xl mx-auto mb-8">
            Book flights, hotels, tours, and complete travel packages with our advanced booking platform. 
            Experience seamless travel planning with premium service and unbeatable prices 🌍
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { label: 'Destinations', value: '500+', icon: <Globe className="w-6 h-6" /> },
              { label: 'Happy Travelers', value: '2M+', icon: <UserCheck className="w-6 h-6" /> },
              { label: 'Avg. Savings', value: '35%', icon: <Percent className="w-6 h-6" /> },
              { label: 'Booking Time', value: '< 5min', icon: <Zap className="w-6 h-6" /> }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/20"
              >
                <div className="text-blue-400 mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-blue-200 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Booking Interface */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-blue-800/50 to-purple-800/50 backdrop-blur-sm rounded-3xl border border-blue-400/30 overflow-hidden"
        >
          {/* Tab Navigation */}
          <div className="p-8 border-b border-blue-400/20">
            <div className="flex gap-2 mb-6">
              {[
                { id: 'search', label: 'Search', icon: <Search className="w-4 h-4" /> },
                { id: 'results', label: 'Results', icon: <Filter className="w-4 h-4" /> },
                { id: 'booking', label: 'Booking', icon: <CreditCard className="w-4 h-4" /> },
                { id: 'confirmation', label: 'Confirmation', icon: <CheckCircle className="w-4 h-4" /> }
              ].map((tab, index) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id as any)}
                  disabled={index > 0 && selectedTab === 'search'}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    selectedTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-blue-400 border border-blue-400/30'
                      : 'text-blue-200 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {selectedTab === 'search' && (
                <motion.div
                  key="search"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <Search className="w-6 h-6 text-blue-400" />
                    Find Your Perfect Trip
                  </h3>

                  {/* Search Form */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Booking Type */}
                    <div className="space-y-2">
                      <label className="text-blue-200 font-medium">Booking Type</label>
                      <select
                        value={searchFilters.type}
                        onChange={(e) => setSearchFilters(prev => ({ ...prev, type: e.target.value as any }))}
                        className="w-full bg-blue-900/50 border border-blue-400/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-400"
                        title="Select booking type"
                      >
                        <option value="all">All Types</option>
                        <option value="flight">Flights</option>
                        <option value="hotel">Hotels</option>
                        <option value="tour">Tours</option>
                        <option value="package">Packages</option>
                      </select>
                    </div>

                    {/* Destination */}
                    <div className="space-y-2">
                      <label className="text-blue-200 font-medium">Destination</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                        <input
                          type="text"
                          placeholder="Where to?"
                          value={searchFilters.location}
                          onChange={(e) => setSearchFilters(prev => ({ ...prev, location: e.target.value }))}
                          className="w-full bg-blue-900/50 border border-blue-400/30 rounded-xl pl-12 pr-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-blue-400"
                        />
                      </div>
                    </div>

                    {/* Guests */}
                    <div className="space-y-2">
                      <label className="text-blue-200 font-medium">Guests</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                        <select
                          value={searchFilters.guests}
                          onChange={(e) => setSearchFilters(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
                          className="w-full bg-blue-900/50 border border-blue-400/30 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-blue-400"
                          title="Select number of guests"
                        >
                          {[1, 2, 3, 4, 5, 6].map(num => (
                            <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Price Range */}
                    <div className="space-y-2">
                      <label className="text-blue-200 font-medium">Budget Range</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                        <select
                          onChange={(e) => {
                            const [min, max] = e.target.value.split('-').map(Number);
                            setSearchFilters(prev => ({ ...prev, priceRange: [min, max] }));
                          }}
                          className="w-full bg-blue-900/50 border border-blue-400/30 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-blue-400"
                          title="Select price range"
                        >
                          <option value="0-5000">Any Budget</option>
                          <option value="0-500">Under $500</option>
                          <option value="500-1000">$500 - $1,000</option>
                          <option value="1000-2500">$1,000 - $2,500</option>
                          <option value="2500-5000">$2,500+</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Search Button */}
                  <div className="text-center">
                    <button
                      onClick={handleSearch}
                      disabled={isLoading}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 text-white font-bold py-4 px-12 rounded-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 mx-auto"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Searching...
                        </>
                      ) : (
                        <>
                          <Search className="w-5 h-5" />
                          Search Deals
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {selectedTab === 'results' && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                      <Filter className="w-6 h-6 text-blue-400" />
                      Search Results ({filteredOptions.length})
                    </h3>
                    <button
                      onClick={() => setSelectedTab('search')}
                      className="text-blue-400 hover:text-blue-300 flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Search
                    </button>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-8">
                    {filteredOptions.map((option, index) => (
                      <motion.div
                        key={option.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="bg-gradient-to-br from-blue-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-blue-400/20 hover:scale-105 transition-all duration-300 group"
                      >
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={option.image}
                            alt={option.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          
                          {/* Tags */}
                          <div className="absolute top-4 left-4 flex gap-2">
                            {option.tags.map((tag, idx) => (
                              <span
                                key={idx}
                                className="bg-blue-600/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Favorite Button */}
                          <button
                            onClick={() => toggleFavorite(option.id)}
                            className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                            title="Add to favorites"
                          >
                            <Heart className={`w-5 h-5 ${favorites.includes(option.id) ? 'text-red-400 fill-current' : 'text-white'}`} />
                          </button>

                          {/* Discount Badge */}
                          {option.discount && (
                            <div className="absolute bottom-4 left-4 bg-red-600 text-white text-sm font-bold px-3 py-1 rounded-lg">
                              -{option.discount}% OFF
                            </div>
                          )}

                          {/* Type Icon */}
                          <div className="absolute bottom-4 right-4 p-2 bg-blue-600/80 backdrop-blur-sm rounded-lg">
                            <div className="text-white">{getTypeIcon(option.type)}</div>
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="text-xl font-bold text-white mb-1">{option.title}</h4>
                              <div className="flex items-center gap-2 text-blue-200 text-sm">
                                <MapPin className="w-4 h-4" />
                                {option.location}
                                {option.duration && (
                                  <>
                                    <span>•</span>
                                    <Clock className="w-4 h-4" />
                                    {option.duration}
                                  </>
                                )}
                              </div>
                            </div>
                            <div className={`px-2 py-1 rounded-lg text-xs font-medium ${
                              option.availability === 'available' ? 'bg-green-600/20 text-green-400' :
                              option.availability === 'limited' ? 'bg-yellow-600/20 text-yellow-400' :
                              'bg-red-600/20 text-red-400'
                            }`}>
                              {option.availability}
                            </div>
                          </div>

                          <p className="text-blue-200 text-sm mb-4">{option.description}</p>

                          {/* Features */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {option.features.slice(0, 3).map((feature, idx) => (
                              <span
                                key={idx}
                                className="bg-blue-500/20 text-blue-300 text-xs px-2 py-1 rounded-lg"
                              >
                                {feature}
                              </span>
                            ))}
                            {option.features.length > 3 && (
                              <span className="text-blue-300 text-xs">
                                +{option.features.length - 3} more
                              </span>
                            )}
                          </div>

                          {/* Rating and Price */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span className="text-white font-medium">{option.rating}</span>
                              </div>
                              <span className="text-blue-200 text-sm">({option.reviews} reviews)</span>
                            </div>
                            
                            <div className="text-right">
                              {option.originalPrice && (
                                <div className="text-blue-300 text-sm line-through">
                                  ${option.originalPrice}
                                </div>
                              )}
                              <div className="text-2xl font-bold text-white">
                                ${option.price}
                              </div>
                            </div>
                          </div>

                          {/* Book Button */}
                          <button
                            onClick={() => handleBooking(option)}
                            disabled={option.availability === 'sold-out'}
                            className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                          >
                            <Ticket className="w-4 h-4" />
                            {option.availability === 'sold-out' ? 'Sold Out' : 'Book Now'}
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {selectedTab === 'booking' && selectedBooking && (
                <motion.div
                  key="booking"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                      <CreditCard className="w-6 h-6 text-blue-400" />
                      Complete Your Booking
                    </h3>
                    <button
                      onClick={() => setSelectedTab('results')}
                      className="text-blue-400 hover:text-blue-300 flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Results
                    </button>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Booking Summary */}
                    <div className="bg-gradient-to-br from-blue-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/20">
                      <h4 className="text-xl font-bold text-white mb-4">Booking Summary</h4>
                      
                      <div className="relative h-32 rounded-xl overflow-hidden mb-4">
                        <Image
                          src={selectedBooking.image}
                          alt={selectedBooking.title}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="space-y-3">
                        <div>
                          <h5 className="text-lg font-bold text-white">{selectedBooking.title}</h5>
                          <p className="text-blue-200 text-sm">{selectedBooking.description}</p>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-blue-200">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {selectedBooking.location}
                          </div>
                          {selectedBooking.duration && (
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {selectedBooking.duration}
                            </div>
                          )}
                        </div>

                        <div className="border-t border-blue-400/20 pt-3">
                          <div className="flex justify-between items-center">
                            <span className="text-blue-200">Subtotal:</span>
                            <span className="text-white font-medium">${selectedBooking.price}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-blue-200">Taxes & Fees:</span>
                            <span className="text-white font-medium">${Math.round(selectedBooking.price * 0.12)}</span>
                          </div>
                          <div className="flex justify-between items-center text-lg font-bold">
                            <span className="text-white">Total:</span>
                            <span className="text-blue-400">${Math.round(selectedBooking.price * 1.12)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Payment Form */}
                    <div className="space-y-6">
                      <div className="bg-gradient-to-br from-blue-600/30 to-purple-600/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/20">
                        <h4 className="text-xl font-bold text-white mb-4">Payment Information</h4>
                        
                        <div className="space-y-4">
                          <div>
                            <label className="text-blue-200 font-medium mb-2 block">Card Number</label>
                            <input
                              type="text"
                              placeholder="1234 5678 9012 3456"
                              className="w-full bg-blue-900/50 border border-blue-400/30 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-blue-400"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-blue-200 font-medium mb-2 block">Expiry Date</label>
                              <input
                                type="text"
                                placeholder="MM/YY"
                                className="w-full bg-blue-900/50 border border-blue-400/30 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-blue-400"
                              />
                            </div>
                            <div>
                              <label className="text-blue-200 font-medium mb-2 block">CVV</label>
                              <input
                                type="text"
                                placeholder="123"
                                className="w-full bg-blue-900/50 border border-blue-400/30 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-blue-400"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-blue-200 font-medium mb-2 block">Cardholder Name</label>
                            <input
                              type="text"
                              placeholder="John Doe"
                              className="w-full bg-blue-900/50 border border-blue-400/30 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-blue-400"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Security Features */}
                      <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-2xl p-4 border border-green-400/20">
                        <div className="flex items-center gap-3">
                          <Shield className="w-6 h-6 text-green-400" />
                          <div>
                            <div className="text-white font-medium">Secure Payment</div>
                            <div className="text-green-200 text-sm">256-bit SSL encryption</div>
                          </div>
                        </div>
                      </div>

                      {/* Complete Booking Button */}
                      <button
                        onClick={() => setSelectedTab('confirmation')}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-5 h-5" />
                        Complete Booking
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {selectedTab === 'confirmation' && (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="text-center space-y-8"
                >
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-3xl font-bold text-white mb-4">Booking Confirmed!</h3>
                  <p className="text-xl text-blue-200 max-w-2xl mx-auto">
                    Your booking has been successfully confirmed. You will receive a confirmation email shortly 
                    with all the details and next steps.
                  </p>

                  <div className="bg-gradient-to-br from-green-600/30 to-emerald-600/30 backdrop-blur-sm rounded-2xl p-8 border border-green-400/20 max-w-2xl mx-auto">
                    <div className="text-2xl font-bold text-white mb-4">Booking Reference</div>
                    <div className="text-3xl font-mono text-green-400 mb-6">VNH-{Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <Phone className="w-6 h-6 text-green-400 mx-auto mb-2" />
                        <div className="text-white font-medium">24/7 Support</div>
                        <div className="text-green-200 text-sm">+1-800-VANHSYA</div>
                      </div>
                      <div>
                        <Mail className="w-6 h-6 text-green-400 mx-auto mb-2" />
                        <div className="text-white font-medium">Email Support</div>
                        <div className="text-green-200 text-sm">support@vanhsya.com</div>
                      </div>
                      <div>
                        <MessageCircle className="w-6 h-6 text-green-400 mx-auto mb-2" />
                        <div className="text-white font-medium">Live Chat</div>
                        <div className="text-green-200 text-sm">Available 24/7</div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedTab('search');
                      setSelectedBooking(null);
                    }}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105"
                  >
                    Book Another Trip
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TicketBookingSystem;