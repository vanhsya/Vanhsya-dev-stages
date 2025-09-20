'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, MapPin, TrendingUp, Shield, Clock, Globe, DollarSign, ArrowUpDown, Banknote, Smartphone } from 'lucide-react';

interface ExchangeRate {
  from: string;
  to: string;
  rate: number;
  change: number;
  flag: string;
}

interface ATMLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  country: string;
  services: string[];
  hours: string;
  coordinates: { lat: number; lng: number };
}

const exchangeRates: ExchangeRate[] = [
  { from: 'USD', to: 'CAD', rate: 1.35, change: 0.02, flag: '🇺🇸→🇨🇦' },
  { from: 'USD', to: 'EUR', rate: 0.85, change: -0.01, flag: '🇺🇸→🇪🇺' },
  { from: 'USD', to: 'GBP', rate: 0.73, change: 0.01, flag: '🇺🇸→🇬🇧' },
  { from: 'USD', to: 'AUD', rate: 1.52, change: 0.03, flag: '🇺🇸→🇦🇺' },
  { from: 'CAD', to: 'USD', rate: 0.74, change: -0.01, flag: '🇨🇦→🇺🇸' },
  { from: 'EUR', to: 'USD', rate: 1.18, change: 0.02, flag: '🇪🇺→🇺🇸' },
];

const atmLocations: ATMLocation[] = [
  {
    id: '1',
    name: 'VANHSYA Financial Center',
    address: '123 Immigration Ave',
    city: 'Toronto',
    country: 'Canada',
    services: ['Currency Exchange', 'Money Transfer', 'Card Services', 'Digital Wallet'],
    hours: '24/7',
    coordinates: { lat: 43.6532, lng: -79.3832 }
  },
  {
    id: '2',
    name: 'VANHSYA Express',
    address: '456 Visa Street',
    city: 'Vancouver',
    country: 'Canada',
    services: ['Quick Exchange', 'ATM Services', 'Mobile Banking'],
    hours: '6:00 AM - 11:00 PM',
    coordinates: { lat: 49.2827, lng: -123.1207 }
  },
  {
    id: '3',
    name: 'VANHSYA Global Hub',
    address: '789 International Blvd',
    city: 'Sydney',
    country: 'Australia',
    services: ['Multi-Currency', 'Investment Services', 'Crypto Exchange'],
    hours: '24/7',
    coordinates: { lat: -33.8688, lng: 151.2093 }
  }
];

const VanhsyaATM: React.FC = () => {
  const [selectedService, setSelectedService] = useState<'exchange' | 'atm' | 'transfer'>('exchange');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('CAD');
  const [amount, setAmount] = useState(1000);

  const getCurrentRate = () => {
    const rate = exchangeRates.find(r => r.from === fromCurrency && r.to === toCurrency);
    return rate ? rate.rate : 1;
  };

  const convertedAmount = amount * getCurrentRate();

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-3xl" />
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
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-100 to-teal-100 px-6 py-3 rounded-full mb-6">
            <CreditCard className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-800 font-semibold">VANHSYA Financial Services</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Money Exchange & ATM Network
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Seamless currency exchange, secure money transfers, and comprehensive ATM services 
            designed specifically for immigrants and international travelers.
          </p>
        </motion.div>

        {/* Service Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white rounded-2xl p-2 shadow-lg">
            {[
              { key: 'exchange', label: 'Currency Exchange', icon: ArrowUpDown },
              { key: 'atm', label: 'ATM Locations', icon: MapPin },
              { key: 'transfer', label: 'Money Transfer', icon: Banknote }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setSelectedService(key as 'exchange' | 'atm' | 'transfer')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                  selectedService === key
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-emerald-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Currency Exchange Section */}
        {selectedService === 'exchange' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-12 mb-16"
          >
            {/* Exchange Calculator */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Currency Calculator</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">From</label>
                  <div className="flex gap-4">
                    <select
                      value={fromCurrency}
                      onChange={(e) => setFromCurrency(e.target.value)}
                      className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      title="Select source currency"
                    >
                      <option value="USD">USD - US Dollar</option>
                      <option value="CAD">CAD - Canadian Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                      <option value="AUD">AUD - Australian Dollar</option>
                    </select>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="w-32 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      title="Enter amount to convert"
                      placeholder="Amount"
                    />
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => {
                      const temp = fromCurrency;
                      setFromCurrency(toCurrency);
                      setToCurrency(temp);
                    }}
                    className="p-3 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-200 transition-colors duration-300"
                    title="Swap currencies"
                    aria-label="Swap source and target currencies"
                  >
                    <ArrowUpDown className="w-5 h-5" />
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">To</label>
                  <div className="flex gap-4">
                    <select
                      value={toCurrency}
                      onChange={(e) => setToCurrency(e.target.value)}
                      className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      title="Select target currency"
                    >
                      <option value="CAD">CAD - Canadian Dollar</option>
                      <option value="USD">USD - US Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                      <option value="AUD">AUD - Australian Dollar</option>
                    </select>
                    <div className="w-32 p-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-700 font-semibold">
                      {convertedAmount.toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 p-4 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Exchange Rate</span>
                    <span className="font-bold text-emerald-600">
                      1 {fromCurrency} = {getCurrentRate().toFixed(4)} {toCurrency}
                    </span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-xl font-bold hover:from-emerald-600 hover:to-teal-600 transition-all duration-300">
                  Exchange Now
                </button>
              </div>
            </div>

            {/* Live Exchange Rates */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Live Exchange Rates</h3>
              
              <div className="space-y-4">
                {exchangeRates.map((rate, index) => (
                  <motion.div
                    key={`${rate.from}-${rate.to}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{rate.flag}</span>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {rate.from}/{rate.to}
                        </div>
                        <div className="text-sm text-gray-600">
                          1 {rate.from} = {rate.rate.toFixed(4)} {rate.to}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">
                        {rate.rate.toFixed(4)}
                      </div>
                      <div className={`text-sm flex items-center gap-1 ${
                        rate.change >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        <TrendingUp className={`w-3 h-3 ${rate.change < 0 ? 'rotate-180' : ''}`} />
                        {rate.change >= 0 ? '+' : ''}{rate.change.toFixed(3)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-emerald-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-semibold text-emerald-800">
                    Rates updated every 30 seconds
                  </span>
                </div>
                <p className="text-xs text-emerald-700">
                  Best rates guaranteed with zero hidden fees
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* ATM Locations Section */}
        {selectedService === 'atm' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          >
            {atmLocations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-emerald-100 rounded-xl">
                    <MapPin className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{location.name}</h3>
                    <p className="text-gray-600">{location.city}, {location.country}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-700 mb-2">{location.address}</p>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{location.hours}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Available Services</h4>
                  <div className="space-y-2">
                    {location.services.map((service, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                        <span className="text-sm text-gray-600">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-600 transition-all duration-300">
                  Get Directions
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Money Transfer Section */}
        {selectedService === 'transfer' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-12 shadow-xl mb-16"
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Secure Money Transfer
              </h3>
              <p className="text-xl text-gray-600">
                Send money globally with competitive rates and maximum security
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Shield,
                  title: 'Bank-Level Security',
                  description: 'Advanced encryption and fraud protection for all transactions'
                },
                {
                  icon: Globe,
                  title: 'Global Network',
                  description: 'Send money to over 200 countries and territories worldwide'
                },
                {
                  icon: Smartphone,
                  title: 'Mobile App',
                  description: 'Track transfers in real-time with our mobile application'
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="p-4 bg-emerald-100 rounded-2xl w-fit mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-12 py-4 rounded-xl font-bold hover:from-emerald-600 hover:to-teal-600 transition-all duration-300">
                Start Transfer
              </button>
            </div>
          </motion.div>
        )}

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            {
              icon: Shield,
              title: 'Secure & Safe',
              description: 'Bank-level security with insurance protection'
            },
            {
              icon: Clock,
              title: '24/7 Service',
              description: 'Round-the-clock availability at key locations'
            },
            {
              icon: DollarSign,
              title: 'Best Rates',
              description: 'Competitive exchange rates with no hidden fees'
            },
            {
              icon: Smartphone,
              title: 'Digital First',
              description: 'Mobile app integration for seamless experience'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="p-4 bg-emerald-100 rounded-2xl w-fit mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-emerald-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VanhsyaATM;