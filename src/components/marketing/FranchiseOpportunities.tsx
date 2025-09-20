'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Users, TrendingUp, Crown, Building, Star, ArrowRight, CheckCircle } from 'lucide-react';

interface FranchiseLocation {
  id: string;
  country: string;
  city: string;
  price: number;
  population: number;
  marketPotential: 'High' | 'Medium' | 'Low';
  status: 'Available' | 'Reserved' | 'Sold';
  features: string[];
  roi: string;
  flag: string;
}

const franchiseLocations: FranchiseLocation[] = [
  {
    id: '1',
    country: 'Canada',
    city: 'Toronto',
    price: 250000,
    population: 2930000,
    marketPotential: 'High',
    status: 'Available',
    features: ['Prime location', 'High immigration demand', 'Government support'],
    roi: '25-35%',
    flag: '🇨🇦'
  },
  {
    id: '2',
    country: 'Australia',
    city: 'Sydney',
    price: 300000,
    population: 5312000,
    marketPotential: 'High',
    status: 'Available',
    features: ['Growing market', 'Premium clientele', 'Strategic partnerships'],
    roi: '30-40%',
    flag: '🇦🇺'
  },
  {
    id: '3',
    country: 'United Kingdom',
    city: 'London',
    price: 400000,
    population: 9540000,
    marketPotential: 'High',
    status: 'Reserved',
    features: ['Financial hub', 'International gateway', 'Established network'],
    roi: '35-45%',
    flag: '🇬🇧'
  },
  {
    id: '4',
    country: 'Germany',
    city: 'Berlin',
    price: 200000,
    population: 3669000,
    marketPotential: 'Medium',
    status: 'Available',
    features: ['EU gateway', 'Tech hub', 'Growing demand'],
    roi: '20-30%',
    flag: '🇩🇪'
  },
  {
    id: '5',
    country: 'United States',
    city: 'New York',
    price: 500000,
    population: 8336000,
    marketPotential: 'High',
    status: 'Sold',
    features: ['Global center', 'Premium market', 'High volume'],
    roi: '40-50%',
    flag: '🇺🇸'
  },
  {
    id: '6',
    country: 'Singapore',
    city: 'Singapore',
    price: 350000,
    population: 5896000,
    marketPotential: 'High',
    status: 'Available',
    features: ['Asian hub', 'Business friendly', 'Strategic location'],
    roi: '28-38%',
    flag: '🇸🇬'
  }
];

const FranchiseOpportunities: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Available' | 'Reserved' | 'Sold'>('All');

  const filteredLocations = franchiseLocations.filter(location => 
    filter === 'All' || location.status === filter
  );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatPopulation = (population: number) => {
    return new Intl.NumberFormat('en-US').format(population);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-red-400 to-pink-500 rounded-full blur-3xl" />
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
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 px-6 py-3 rounded-full mb-6">
            <Building className="w-5 h-5 text-amber-600" />
            <span className="text-amber-800 font-semibold">Franchise Opportunities</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent">
              Own Your Territory
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Secure exclusive franchise rights for prime immigration service territories worldwide. 
            Build your empire with our proven business model and comprehensive support system.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white rounded-2xl p-2 shadow-lg">
            {['All', 'Available', 'Reserved', 'Sold'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status as 'All' | 'Available' | 'Reserved' | 'Sold')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  filter === status
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-amber-600'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Franchise Locations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredLocations.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 ${
                location.status === 'Available' 
                  ? 'border-green-200 hover:border-green-400' 
                  : location.status === 'Reserved'
                  ? 'border-yellow-200 hover:border-yellow-400'
                  : 'border-red-200 hover:border-red-400'
              }`}
              whileHover={{ scale: 1.02 }}
            >
              {/* Status Badge */}
              <div className="flex items-center justify-between mb-6">
                <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                  location.status === 'Available' 
                    ? 'bg-green-100 text-green-800' 
                    : location.status === 'Reserved'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {location.status}
                </span>
                <span className="text-3xl">{location.flag}</span>
              </div>

              {/* Location Info */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {location.city}
                </h3>
                <p className="text-gray-600 mb-4">{location.country}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-amber-600" />
                    <span className="font-bold text-2xl text-amber-600">
                      {formatPrice(location.price)}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700">
                      {formatPopulation(location.population)} population
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">
                      ROI: {location.roi}
                    </span>
                  </div>
                </div>
              </div>

              {/* Market Potential */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-5 h-5 text-amber-500" />
                  <span className="font-semibold text-gray-900">Market Potential</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  location.marketPotential === 'High' 
                    ? 'bg-green-100 text-green-800' 
                    : location.marketPotential === 'Medium'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {location.marketPotential}
                </span>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Key Features</h4>
                <div className="space-y-2">
                  {location.features.slice(0, 2).map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  location.status === 'Available'
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
                    : location.status === 'Reserved'
                    ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white hover:from-yellow-600 hover:to-amber-600'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                disabled={location.status === 'Sold'}
              >
                {location.status === 'Available' ? 'Secure Territory' : 
                 location.status === 'Reserved' ? 'Join Waitlist' : 'Sold Out'}
                {location.status !== 'Sold' && <ArrowRight className="w-4 h-4" />}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-12 text-white"
        >
          <Crown className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
          <h3 className="text-3xl font-bold mb-4">
            Ready to Build Your Immigration Empire?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Join our exclusive franchise network and become the go-to immigration expert in your territory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-amber-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors duration-300">
              Schedule Consultation
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-amber-600 transition-colors duration-300">
              Download Franchise Kit
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FranchiseOpportunities;