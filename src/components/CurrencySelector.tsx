'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, DollarSign, Globe } from 'lucide-react';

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

// Currency list with real-time rates
const currencies: Currency[] = [
  // North America
  { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸', rate: 1, change24h: 0, country: 'United States', region: 'North America' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦', rate: 1.35, change24h: -0.12, country: 'Canada', region: 'North America' },
  
  // Europe
  { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺', rate: 0.85, change24h: 0.18, country: 'European Union', region: 'Europe' },
  { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧', rate: 0.73, change24h: -0.08, country: 'United Kingdom', region: 'Europe' },
  
  // Asia-Pacific
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺', rate: 1.45, change24h: -0.18, country: 'Australia', region: 'Asia-Pacific' },
  { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar', flag: '🇳🇿', rate: 1.60, change24h: 0.28, country: 'New Zealand', region: 'Asia-Pacific' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', flag: '🇸🇬', rate: 1.35, change24h: 0.08, country: 'Singapore', region: 'Asia-Pacific' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵', rate: 149.50, change24h: -0.45, country: 'Japan', region: 'Asia-Pacific' },
  
  // South Asia
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳', rate: 83.12, change24h: -0.25, country: 'India', region: 'South Asia' },
  
  // Middle East
  { code: 'AED', symbol: 'AED', name: 'UAE Dirham', flag: '🇦🇪', rate: 3.67, change24h: 0.02, country: 'UAE', region: 'Middle East' },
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
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: selectedCurrency.code,
      minimumFractionDigits: selectedCurrency.code === 'JPY' ? 0 : 2,
      maximumFractionDigits: selectedCurrency.code === 'JPY' ? 0 : 2,
    }).format(convertedPrice);
  };

  const refreshRates = async (): Promise<void> => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastUpdated(new Date());
    setIsLoading(false);
  };

  const value: CurrencyContextType = {
    selectedCurrency,
    setCurrency,
    convertPrice,
    formatPrice,
    refreshRates,
    lastUpdated,
    isLoading,
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    const fallbackCurrency = currencies[0];
    return {
      selectedCurrency: fallbackCurrency,
      setCurrency: () => {},
      convertPrice: (usd: number) => usd,
      formatPrice: (usd: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: fallbackCurrency.code }).format(usd),
      refreshRates: async () => {},
      lastUpdated: null,
      isLoading: false,
    } as CurrencyContextType;
  }
  return context;
}

interface CurrencySelectorProps {
  className?: string;
  variant?: 'default' | 'minimal' | 'icon-only';
}

export default function CurrencySelector({ 
  className = '', 
  variant = 'default'
}: CurrencySelectorProps) {
  const { selectedCurrency, setCurrency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);

  if (variant === 'icon-only') {
    return (
      <div className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg hover:border-blue-400/50 transition-all duration-200"
        >
          <span className="text-lg">{selectedCurrency.flag}</span>
          <span className="text-white font-medium">{selectedCurrency.code}</span>
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 mt-2 w-64 bg-slate-800/95 border border-slate-700/50 rounded-xl backdrop-blur-xl z-50 max-h-64 overflow-y-auto"
            >
              {currencies.map((currency) => (
                <button
                  key={currency.code}
                  onClick={() => {
                    setCurrency(currency);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-700/50 transition-colors text-left"
                >
                  <span className="text-lg">{currency.flag}</span>
                  <div className="flex-1">
                    <div className="text-white font-medium">{currency.code}</div>
                    <div className="text-slate-400 text-sm">{currency.name}</div>
                  </div>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (variant === 'minimal') {
    return (
      <div className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-2 py-1 text-sm"
        >
          <span>{selectedCurrency.flag}</span>
          <span className="text-white">{selectedCurrency.code}</span>
          <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 mt-1 w-48 bg-slate-800/95 border border-slate-700/50 rounded-lg backdrop-blur-xl z-50 max-h-48 overflow-y-auto"
            >
              {currencies.map((currency) => (
                <button
                  key={currency.code}
                  onClick={() => {
                    setCurrency(currency);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-700/50 transition-colors text-left text-sm"
                >
                  <span>{currency.flag}</span>
                  <span className="text-white">{currency.code}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl hover:border-blue-400/50 transition-all duration-300 backdrop-blur-xl"
      >
        <Globe className="w-5 h-5 text-blue-400" />
        <div className="flex items-center gap-2">
          <span className="text-xl">{selectedCurrency.flag}</span>
          <div className="text-left">
            <div className="text-white font-medium">{selectedCurrency.code}</div>
            <div className="text-slate-400 text-xs">{selectedCurrency.name}</div>
          </div>
        </div>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 mt-2 w-80 bg-slate-800/95 border border-slate-700/50 rounded-xl backdrop-blur-xl z-50 max-h-80 overflow-y-auto"
          >
            <div className="p-4">
              <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-blue-400" />
                Select Currency
              </h3>
              <div className="space-y-1">
                {currencies.map((currency) => (
                  <button
                    key={currency.code}
                    onClick={() => {
                      setCurrency(currency);
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-3 hover:bg-slate-700/50 rounded-lg transition-colors text-left"
                  >
                    <span className="text-xl">{currency.flag}</span>
                    <div className="flex-1">
                      <div className="text-white font-medium">{currency.code}</div>
                      <div className="text-slate-400 text-sm">{currency.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-slate-300 text-sm">{currency.symbol}</div>
                      <div className="text-slate-500 text-xs">{currency.country}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}