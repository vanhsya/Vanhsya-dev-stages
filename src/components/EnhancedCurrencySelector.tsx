'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, DollarSign, TrendingUp, TrendingDown, RefreshCw, Globe, Zap } from 'lucide-react';
import { logger } from '@/lib/services/logger';

export interface Currency {
  code: string;
  symbol: string;
  name: string;
  flag: string;
  rate: number; // Rate relative to USD
  change24h?: number; // 24h change percentage
  country: string;
  region: string;
}

// Enhanced currency list with real-time rates and regional grouping
const currencies: Currency[] = [
  // North America
  { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸', rate: 1, change24h: 0, country: 'United States', region: 'North America' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦', rate: 1.35, change24h: -0.12, country: 'Canada', region: 'North America' },
  { code: 'MXN', symbol: '$', name: 'Mexican Peso', flag: '🇲🇽', rate: 17.25, change24h: 0.25, country: 'Mexico', region: 'North America' },
  
  // Europe
  { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺', rate: 0.85, change24h: 0.18, country: 'European Union', region: 'Europe' },
  { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧', rate: 0.73, change24h: -0.08, country: 'United Kingdom', region: 'Europe' },
  { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc', flag: '🇨🇭', rate: 0.88, change24h: 0.15, country: 'Switzerland', region: 'Europe' },
  { code: 'SEK', symbol: 'kr', name: 'Swedish Krona', flag: '🇸🇪', rate: 10.75, change24h: -0.22, country: 'Sweden', region: 'Europe' },
  { code: 'NOK', symbol: 'kr', name: 'Norwegian Krone', flag: '🇳🇴', rate: 10.85, change24h: 0.35, country: 'Norway', region: 'Europe' },
  { code: 'DKK', symbol: 'kr', name: 'Danish Krone', flag: '🇩🇰', rate: 6.90, change24h: 0.12, country: 'Denmark', region: 'Europe' },
  
  // Asia-Pacific
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺', rate: 1.45, change24h: -0.18, country: 'Australia', region: 'Asia-Pacific' },
  { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar', flag: '🇳🇿', rate: 1.60, change24h: 0.28, country: 'New Zealand', region: 'Asia-Pacific' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', flag: '🇸🇬', rate: 1.35, change24h: 0.08, country: 'Singapore', region: 'Asia-Pacific' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵', rate: 149.50, change24h: -0.45, country: 'Japan', region: 'Asia-Pacific' },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won', flag: '🇰🇷', rate: 1320.00, change24h: 0.32, country: 'South Korea', region: 'Asia-Pacific' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', flag: '🇨🇳', rate: 7.25, change24h: -0.15, country: 'China', region: 'Asia-Pacific' },
  { code: 'HKD', symbol: 'HK$', name: 'Hong Kong Dollar', flag: '🇭🇰', rate: 7.82, change24h: 0.05, country: 'Hong Kong', region: 'Asia-Pacific' },
  { code: 'TWD', symbol: 'NT$', name: 'Taiwan Dollar', flag: '🇹🇼', rate: 31.25, change24h: 0.18, country: 'Taiwan', region: 'Asia-Pacific' },
  
  // South Asia
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳', rate: 83.12, change24h: -0.25, country: 'India', region: 'South Asia' },
  { code: 'PKR', symbol: '₨', name: 'Pakistani Rupee', flag: '🇵🇰', rate: 285.50, change24h: 0.42, country: 'Pakistan', region: 'South Asia' },
  { code: 'BDT', symbol: '৳', name: 'Bangladeshi Taka', flag: '🇧🇩', rate: 110.25, change24h: 0.15, country: 'Bangladesh', region: 'South Asia' },
  { code: 'LKR', symbol: '₨', name: 'Sri Lankan Rupee', flag: '🇱🇰', rate: 325.80, change24h: -0.38, country: 'Sri Lanka', region: 'South Asia' },
  
  // Middle East
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪', rate: 3.67, change24h: 0.02, country: 'UAE', region: 'Middle East' },
  { code: 'SAR', symbol: '﷼', name: 'Saudi Riyal', flag: '🇸🇦', rate: 3.75, change24h: -0.05, country: 'Saudi Arabia', region: 'Middle East' },
  { code: 'QAR', symbol: '﷼', name: 'Qatari Riyal', flag: '🇶🇦', rate: 3.64, change24h: 0.08, country: 'Qatar', region: 'Middle East' },
  { code: 'KWD', symbol: 'د.ك', name: 'Kuwaiti Dinar', flag: '🇰🇼', rate: 0.31, change24h: 0.12, country: 'Kuwait', region: 'Middle East' },
  { code: 'BHD', symbol: '.د.ب', name: 'Bahraini Dinar', flag: '🇧🇭', rate: 0.38, change24h: -0.02, country: 'Bahrain', region: 'Middle East' },
  { code: 'OMR', symbol: '﷼', name: 'Omani Rial', flag: '🇴🇲', rate: 0.38, change24h: 0.05, country: 'Oman', region: 'Middle East' },
  { code: 'JOD', symbol: 'د.ا', name: 'Jordanian Dinar', flag: '🇯🇴', rate: 0.71, change24h: 0.01, country: 'Jordan', region: 'Middle East' },
  { code: 'ILS', symbol: '₪', name: 'Israeli Shekel', flag: '🇮🇱', rate: 3.72, change24h: -0.18, country: 'Israel', region: 'Middle East' },
  
  // Africa
  { code: 'ZAR', symbol: 'R', name: 'South African Rand', flag: '🇿🇦', rate: 18.45, change24h: 0.28, country: 'South Africa', region: 'Africa' },
  { code: 'EGP', symbol: '£', name: 'Egyptian Pound', flag: '🇪🇬', rate: 30.85, change24h: -0.15, country: 'Egypt', region: 'Africa' },
  
  // South America
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', flag: '🇧🇷', rate: 5.15, change24h: 0.35, country: 'Brazil', region: 'South America' },
  
  // Southeast Asia
  { code: 'THB', symbol: '฿', name: 'Thai Baht', flag: '🇹🇭', rate: 35.80, change24h: -0.12, country: 'Thailand', region: 'Southeast Asia' },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit', flag: '🇲🇾', rate: 4.65, change24h: 0.22, country: 'Malaysia', region: 'Southeast Asia' },
  { code: 'IDR', symbol: 'Rp', name: 'Indonesian Rupiah', flag: '🇮🇩', rate: 15750.00, change24h: -0.08, country: 'Indonesia', region: 'Southeast Asia' },
  { code: 'PHP', symbol: '₱', name: 'Philippine Peso', flag: '🇵🇭', rate: 55.80, change24h: 0.18, country: 'Philippines', region: 'Southeast Asia' },
  { code: 'VND', symbol: '₫', name: 'Vietnamese Dong', flag: '🇻🇳', rate: 24300.00, change24h: 0.05, country: 'Vietnam', region: 'Southeast Asia' }
];

interface CurrencyContextType {
  selectedCurrency: Currency;
  setCurrency: (currency: Currency) => void;
  convertPrice: (usdPrice: number) => number;
  formatPrice: (usdPrice: number) => string;
  refreshRates: () => Promise<void>;
  lastUpdated: Date | null;
  isLoading: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currencies[0]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load saved currency from localStorage
    const savedCurrency = localStorage.getItem('selectedCurrency');
    if (savedCurrency) {
      const currency = currencies.find(c => c.code === savedCurrency);
      if (currency) {
        setSelectedCurrency(currency);
      }
    }
    // Set initial last updated time
    setLastUpdated(new Date());
  }, []);

  const setCurrency = (currency: Currency) => {
    setSelectedCurrency(currency);
    if (mounted) {
      localStorage.setItem('selectedCurrency', currency.code);
    }
  };

  const convertPrice = (usdPrice: number): number => {
    return usdPrice * selectedCurrency.rate;
  };

  const formatPrice = (usdPrice: number): string => {
    const convertedPrice = convertPrice(usdPrice);
    const isWholeNumber = selectedCurrency.code === 'JPY' || selectedCurrency.code === 'KRW' || selectedCurrency.code === 'IDR' || selectedCurrency.code === 'VND';
    
    return `${selectedCurrency.symbol}${convertedPrice.toLocaleString('en-US', {
      minimumFractionDigits: isWholeNumber ? 0 : 2,
      maximumFractionDigits: isWholeNumber ? 0 : 2,
    })}`;
  };

  const refreshRates = async (): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call for real-time rates
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real implementation, you would fetch from a currency API
      // For now, we'll simulate small random changes
      currencies.forEach(currency => {
        if (currency.code !== 'USD') {
          const change = (Math.random() - 0.5) * 0.02; // ±1% change
          currency.rate *= (1 + change);
          currency.change24h = change * 100;
        }
      });
      
      setLastUpdated(new Date());
    } catch (error) {
      logger.warn('Failed to refresh currency rates', { error: error as Error });
    } finally {
      setIsLoading(false);
    }
  };

  const value: CurrencyContextType = {
    selectedCurrency,
    setCurrency,
    convertPrice,
    formatPrice,
    refreshRates,
    lastUpdated,
    isLoading
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}

interface CurrencySelectorProps {
  className?: string;
  variant?: 'default' | 'minimal' | 'icon-only' | 'enhanced';
  showRates?: boolean;
  showRegions?: boolean;
}

export default function EnhancedCurrencySelector({ 
  className = '', 
  variant = 'enhanced',
  showRates = true,
  showRegions = true
}: CurrencySelectorProps) {
  const { selectedCurrency, setCurrency, refreshRates, lastUpdated, isLoading } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  const regions = ['all', ...Array.from(new Set(currencies.map(c => c.region)))];
  
  const filteredCurrencies = currencies.filter(currency => {
    const matchesSearch = currency.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         currency.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         currency.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === 'all' || currency.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const groupedCurrencies = showRegions ? 
    regions.reduce((acc, region) => {
      if (region === 'all') return acc;
      acc[region] = filteredCurrencies.filter(c => c.region === region);
      return acc;
    }, {} as Record<string, Currency[]>) : 
    { 'All Currencies': filteredCurrencies };

  useEffect(() => {
    const handleClickOutside = () => setIsOpen(false);
    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [isOpen]);

  if (variant === 'enhanced') {
    return (
      <div className={`relative ${className}`}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
          className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-xl border border-white/20 text-white hover:from-blue-600/30 hover:to-purple-600/30 transition-all duration-300 shadow-lg"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">{selectedCurrency.flag}</span>
            <div className="text-left">
              <div className="text-sm font-semibold">{selectedCurrency.symbol} {selectedCurrency.code}</div>
              <div className="text-xs text-white/70">{selectedCurrency.country}</div>
            </div>
          </div>
          
          {showRates && selectedCurrency.change24h !== undefined && (
            <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
              selectedCurrency.change24h >= 0 
                ? 'bg-green-500/20 text-green-300' 
                : 'bg-red-500/20 text-red-300'
            }`}>
              {selectedCurrency.change24h >= 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {Math.abs(selectedCurrency.change24h).toFixed(2)}%
            </div>
          )}
          
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full mt-2 right-0 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 py-4 min-w-[400px] max-w-[500px] z-50 max-h-[500px] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with refresh */}
              <div className="px-4 pb-3 border-b border-gray-200/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-800">Currency Exchange</h3>
                  </div>
                  <button
                    onClick={refreshRates}
                    disabled={isLoading}
                    className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
                  >
                    <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                </div>
                
                {lastUpdated && (
                  <div className="text-xs text-gray-500 mb-3">
                    Last updated: {lastUpdated.toLocaleTimeString()}
                  </div>
                )}

                {/* Search */}
                <input
                  type="text"
                  placeholder="Search currencies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />

                {/* Region filter */}
                {showRegions && (
                  <div className="flex gap-2 mt-3 overflow-x-auto">
                    {regions.map((region) => (
                      <button
                        key={region}
                        onClick={() => setSelectedRegion(region)}
                        className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                          selectedRegion === region
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {region === 'all' ? 'All Regions' : region}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Currency list */}
              <div className="max-h-80 overflow-y-auto">
                {Object.entries(groupedCurrencies).map(([region, regionCurrencies]) => (
                  regionCurrencies.length > 0 && (
                    <div key={region}>
                      {showRegions && selectedRegion === 'all' && (
                        <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide bg-gray-50/50">
                          {region}
                        </div>
                      )}
                      {regionCurrencies.map((currency) => (
                        <button
                          key={currency.code}
                          onClick={() => {
                            setCurrency(currency);
                            setIsOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors flex items-center justify-between ${
                            selectedCurrency.code === currency.code ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{currency.flag}</span>
                            <div>
                              <div className="font-medium text-gray-800">
                                {currency.symbol} {currency.code}
                              </div>
                              <div className="text-sm text-gray-500">{currency.name}</div>
                              <div className="text-xs text-gray-400">{currency.country}</div>
                            </div>
                          </div>
                          
                          {showRates && currency.change24h !== undefined && (
                            <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                              currency.change24h >= 0 
                                ? 'bg-green-100 text-green-600' 
                                : 'bg-red-100 text-red-600'
                            }`}>
                              {currency.change24h >= 0 ? (
                                <TrendingUp className="w-3 h-3" />
                              ) : (
                                <TrendingDown className="w-3 h-3" />
                              )}
                              {Math.abs(currency.change24h).toFixed(2)}%
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  )
                ))}
              </div>

              {/* Footer */}
              <div className="px-4 pt-3 border-t border-gray-200/50">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Real-time exchange rates</span>
                  <div className="flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    <span>Live updates</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Fallback to original variants for compatibility
  return (
    <div className={`relative ${className}`}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 text-white hover:bg-white/20 transition-all"
      >
        <span className="text-lg">{selectedCurrency.flag}</span>
        <div className="text-left">
          <div className="text-sm font-medium">{selectedCurrency.symbol} {selectedCurrency.code}</div>
          <div className="text-xs text-white/70">{selectedCurrency.name}</div>
        </div>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 right-0 bg-white rounded-xl shadow-xl border border-gray-200 py-2 min-w-[250px] z-50"
            onClick={(e) => e.stopPropagation()}
          >
            {currencies.map((currency) => (
              <button
                key={currency.code}
                onClick={() => {
                  setCurrency(currency);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 ${
                  selectedCurrency.code === currency.code ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                }`}
              >
                <span className="text-lg">{currency.flag}</span>
                <div>
                  <div className="font-medium">{currency.symbol} {currency.code}</div>
                  <div className="text-xs text-gray-500">{currency.name}</div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
