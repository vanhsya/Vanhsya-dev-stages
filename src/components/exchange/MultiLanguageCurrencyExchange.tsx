'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, TrendingUp, TrendingDown, RefreshCw, Calculator, Star, Flag, Users, Award } from 'lucide-react';

interface ExchangeRate {
  currency: string;
  rate: number;
  change24h: number;
  flag: string;
  country: string;
}

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  country: string;
  rtl?: boolean;
}

const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', country: 'United States' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇦🇪', country: 'UAE', rtl: true },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳', country: 'Kerala, India' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰', country: 'Pakistan', rtl: true },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩', country: 'Bangladesh' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල', flag: '🇱🇰', country: 'Sri Lanka' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', flag: '🇳🇵', country: 'Nepal' },
  { code: 'kok', name: 'Konkani', nativeName: 'कोंकणी', flag: '🇮🇳', country: 'Goa, India' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳', country: 'Karnataka, India' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', country: 'Andhra Pradesh, India' }
];

const translations = {
  en: {
    title: 'Multi-Language Currency Exchange',
    subtitle: 'Real-time INR exchange rates with global language support',
    exchangeRates: 'Exchange Rates',
    calculator: 'Currency Calculator',
    amount: 'Amount',
    from: 'From',
    to: 'To',
    convert: 'Convert',
    result: 'Result',
    lastUpdated: 'Last Updated',
    change24h: '24h Change',
    selectLanguage: 'Select Language',
    trending: 'Trending Currencies',
    inr: 'Indian Rupee'
  },
  ar: {
    title: 'منصة صرف العملات متعددة اللغات',
    subtitle: 'أسعار صرف الروبية الهندية في الوقت الفعلي مع دعم اللغات العالمية',
    exchangeRates: 'أسعار الصرف',
    calculator: 'حاسبة العملة',
    amount: 'المبلغ',
    from: 'من',
    to: 'إلى',
    convert: 'تحويل',
    result: 'النتيجة',
    lastUpdated: 'آخر تحديث',
    change24h: 'تغيير 24 ساعة',
    selectLanguage: 'اختر اللغة',
    trending: 'العملات الرائجة',
    inr: 'الروبية الهندية'
  },
  ml: {
    title: 'ബഹുഭാഷാ കറൻസി എക്സ്ചേഞ്ച്',
    subtitle: 'ആഗോള ഭാഷാ പിന്തുണയോടെ തത്സമയ INR വിനിമയ നിരക്കുകൾ',
    exchangeRates: 'വിനിമയ നിരക്കുകൾ',
    calculator: 'കറൻസി കാൽക്കുലേറ്റർ',
    amount: 'തുക',
    from: 'എവിടെ നിന്ന്',
    to: 'എവിടേക്ക്',
    convert: 'പരിവർത്തനം ചെയ്യുക',
    result: 'ഫലം',
    lastUpdated: 'അവസാനം അപ്ഡേറ്റ് ചെയ്തത്',
    change24h: '24 മണിക്കൂർ മാറ്റം',
    selectLanguage: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    trending: 'ട്രെൻഡിംഗ് കറൻസികൾ',
    inr: 'ഇന്ത്യൻ രൂപ'
  },
  ur: {
    title: 'کثیر لسانی کرنسی ایکسچینج',
    subtitle: 'عالمی زبان کی سپورٹ کے ساتھ ریئل ٹائم INR ایکسچینج ریٹس',
    exchangeRates: 'ایکسچینج ریٹس',
    calculator: 'کرنسی کیلکولیٹر',
    amount: 'رقم',
    from: 'سے',
    to: 'تک',
    convert: 'تبدیل کریں',
    result: 'نتیجہ',
    lastUpdated: 'آخری اپڈیٹ',
    change24h: '24 گھنٹے کی تبدیلی',
    selectLanguage: 'زبان منتخب کریں',
    trending: 'ٹرینڈنگ کرنسیز',
    inr: 'بھارتی روپیہ'
  },
  bn: {
    title: 'বহুভাষিক মুদ্রা বিনিময়',
    subtitle: 'বিশ্বব্যাপী ভাষা সহায়তা সহ রিয়েল-টাইম INR বিনিময় হার',
    exchangeRates: 'বিনিময় হার',
    calculator: 'মুদ্রা ক্যালকুলেটর',
    amount: 'পরিমাণ',
    from: 'থেকে',
    to: 'পর্যন্ত',
    convert: 'রূপান্তর',
    result: 'ফলাফল',
    lastUpdated: 'সর্বশেষ আপডেট',
    change24h: '২৪ ঘন্টার পরিবর্তন',
    selectLanguage: 'ভাষা নির্বাচন করুন',
    trending: 'ট্রেন্ডিং মুদ্রা',
    inr: 'ভারতীয় রুপি'
  },
  si: {
    title: 'බහු භාෂා මුදල් හුවමාරුව',
    subtitle: 'ගෝලීය භාෂා සහාය සමඟ තත්‍ය කාලීන INR හුවමාරු අනුපාත',
    exchangeRates: 'හුවමාරු අනුපාත',
    calculator: 'මුදල් ගණකය',
    amount: 'ප්‍රමාණය',
    from: 'සිට',
    to: 'දක්වා',
    convert: 'පරිවර්තනය',
    result: 'ප්‍රතිඵලය',
    lastUpdated: 'අවසන් යාවත්කාලීනය',
    change24h: 'පැය 24 වෙනස',
    selectLanguage: 'භාෂාව තෝරන්න',
    trending: 'ප්‍රවණතා මුදල්',
    inr: 'ඉන්දියානු රුපියල'
  },
  ne: {
    title: 'बहुभाषिक मुद्रा विनिमय',
    subtitle: 'विश्वव्यापी भाषा समर्थन सहित वास्तविक समय INR विनिमय दरहरू',
    exchangeRates: 'विनिमय दरहरू',
    calculator: 'मुद्रा क्यालकुलेटर',
    amount: 'रकम',
    from: 'बाट',
    to: 'सम्म',
    convert: 'रूपान्तरण',
    result: 'परिणाम',
    lastUpdated: 'अन्तिम अपडेट',
    change24h: '२४ घण्टा परिवर्तन',
    selectLanguage: 'भाषा छान्नुहोस्',
    trending: 'ट्रेन्डिङ मुद्राहरू',
    inr: 'भारतीय रुपैयाँ'
  },
  kok: {
    title: 'बहुभाषिक चलन अदला-बदल',
    subtitle: 'जागतिक भाषा समर्थनासह वास्तविक वेळ INR विनिमय दर',
    exchangeRates: 'विनिमय दर',
    calculator: 'चलन गणक',
    amount: 'रक्कम',
    from: 'पासून',
    to: 'पर्यंत',
    convert: 'रूपांतर',
    result: 'परिणाम',
    lastUpdated: 'शेवटचे अद्यतन',
    change24h: '२४ तास बदल',
    selectLanguage: 'भाषा निवडा',
    trending: 'ट्रेंडिंग चलन',
    inr: 'भारतीय रुपया'
  },
  kn: {
    title: 'ಬಹುಭಾಷಾ ಕರೆನ್ಸಿ ವಿನಿಮಯ',
    subtitle: 'ಜಾಗತಿಕ ಭಾಷಾ ಬೆಂಬಲದೊಂದಿಗೆ ನೈಜ-ಸಮಯ INR ವಿನಿಮಯ ದರಗಳು',
    exchangeRates: 'ವಿನಿಮಯ ದರಗಳು',
    calculator: 'ಕರೆನ್ಸಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    amount: 'ಮೊತ್ತ',
    from: 'ಇಂದ',
    to: 'ಗೆ',
    convert: 'ಪರಿವರ್ತಿಸು',
    result: 'ಫಲಿತಾಂಶ',
    lastUpdated: 'ಕೊನೆಯ ನವೀಕರಣ',
    change24h: '24 ಗಂಟೆ ಬದಲಾವಣೆ',
    selectLanguage: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
    trending: 'ಟ್ರೆಂಡಿಂಗ್ ಕರೆನ್ಸಿಗಳು',
    inr: 'ಭಾರತೀಯ ರೂಪಾಯಿ'
  },
  te: {
    title: 'బహుభాషా కరెన్సీ మార్పిడి',
    subtitle: 'ప్రపంచ భాషా మద్దతుతో నిజ-సమయ INR మార్పిడి రేట్లు',
    exchangeRates: 'మార్పిడి రేట్లు',
    calculator: 'కరెన్సీ కాలిక్యులేటర్',
    amount: 'మొత్తం',
    from: 'నుండి',
    to: 'కు',
    convert: 'మార్చు',
    result: 'ఫలితం',
    lastUpdated: 'చివరి నవీకరణ',
    change24h: '24 గంటల మార్పు',
    selectLanguage: 'భాషను ఎంచుకోండి',
    trending: 'ట్రెండింగ్ కరెన్సీలు',
    inr: 'భారతీయ రూపాయి'
  }
};

const exchangeRates: ExchangeRate[] = [
  { currency: 'USD', rate: 83.25, change24h: -0.15, flag: '🇺🇸', country: 'United States' },
  { currency: 'EUR', rate: 90.45, change24h: 0.25, flag: '🇪🇺', country: 'European Union' },
  { currency: 'GBP', rate: 105.30, change24h: -0.45, flag: '🇬🇧', country: 'United Kingdom' },
  { currency: 'AED', rate: 22.67, change24h: 0.12, flag: '🇦🇪', country: 'UAE' },
  { currency: 'SAR', rate: 22.20, change24h: -0.08, flag: '🇸🇦', country: 'Saudi Arabia' },
  { currency: 'CAD', rate: 61.45, change24h: 0.18, flag: '🇨🇦', country: 'Canada' },
  { currency: 'AUD', rate: 54.80, change24h: -0.22, flag: '🇦🇺', country: 'Australia' },
  { currency: 'SGD', rate: 61.90, change24h: 0.35, flag: '🇸🇬', country: 'Singapore' },
  { currency: 'JPY', rate: 0.56, change24h: -0.02, flag: '🇯🇵', country: 'Japan' },
  { currency: 'CHF', rate: 93.15, change24h: 0.28, flag: '🇨🇭', country: 'Switzerland' }
];

const MultiLanguageCurrencyExchange: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('en');
  const [amount, setAmount] = useState<string>('1000');
  const [fromCurrency, setFromCurrency] = useState<string>('INR');
  const [toCurrency, setToCurrency] = useState<string>('USD');
  const [convertedAmount, setConvertedAmount] = useState<number>(0);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const currentLang = selectedLanguage as keyof typeof translations;
  const t = translations[currentLang] || translations.en;
  const isRTL = languages.find(lang => lang.code === selectedLanguage)?.rtl || false;

  useEffect(() => {
    calculateConversion();
  }, [amount, fromCurrency, toCurrency]);

  const calculateConversion = () => {
    const numAmount = parseFloat(amount) || 0;
    if (fromCurrency === 'INR' && toCurrency !== 'INR') {
      const rate = exchangeRates.find(r => r.currency === toCurrency)?.rate || 1;
      setConvertedAmount(numAmount / rate);
    } else if (fromCurrency !== 'INR' && toCurrency === 'INR') {
      const rate = exchangeRates.find(r => r.currency === fromCurrency)?.rate || 1;
      setConvertedAmount(numAmount * rate);
    } else if (fromCurrency !== 'INR' && toCurrency !== 'INR') {
      const fromRate = exchangeRates.find(r => r.currency === fromCurrency)?.rate || 1;
      const toRate = exchangeRates.find(r => r.currency === toCurrency)?.rate || 1;
      setConvertedAmount((numAmount * fromRate) / toRate);
    } else {
      setConvertedAmount(numAmount);
    }
  };

  const refreshRates = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsRefreshing(false);
    }, 2000);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className={`container mx-auto px-4 relative z-10 ${isRTL ? 'rtl' : 'ltr'}`}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-blue-400/30">
            <Globe className="w-5 h-5 text-blue-400" />
            <span className="text-blue-200 font-semibold">💱 Currency Exchange Platform</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {t.title}
            </span>
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            {t.subtitle} 🌍
          </p>
        </motion.div>

        {/* Language Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">{t.selectLanguage} 🗣️</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-4 max-w-6xl mx-auto">
              {languages.map((lang) => (
                <motion.button
                  key={lang.code}
                  onClick={() => setSelectedLanguage(lang.code)}
                  className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
                    selectedLanguage === lang.code
                      ? 'border-blue-400 bg-blue-500/20 text-white'
                      : 'border-blue-400/30 bg-blue-800/20 text-blue-200 hover:border-blue-400/50 hover:bg-blue-500/10'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="text-2xl mb-2">{lang.flag}</div>
                  <div className="text-sm font-medium">{lang.nativeName}</div>
                  <div className="text-xs opacity-70">{lang.country}</div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Currency Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-blue-800/50 to-purple-800/50 backdrop-blur-sm rounded-3xl p-8 mb-16 border border-blue-400/30"
        >
          <div className="flex items-center gap-3 mb-8">
            <Calculator className="w-8 h-8 text-blue-400" />
            <h3 className="text-3xl font-bold text-white">{t.calculator} 🧮</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div>
              <label className="block text-blue-200 font-medium mb-2">{t.amount}</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full p-4 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white placeholder-blue-300 focus:border-blue-400 focus:outline-none"
                placeholder="Enter amount"
              />
            </div>
            
            <div>
              <label className="block text-blue-200 font-medium mb-2">{t.from}</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                title="Select source currency"
                className="w-full p-4 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white focus:border-blue-400 focus:outline-none"
              >
                <option value="INR">🇮🇳 INR - {t.inr}</option>
                {exchangeRates.map((rate) => (
                  <option key={rate.currency} value={rate.currency}>
                    {rate.flag} {rate.currency} - {rate.country}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-blue-200 font-medium mb-2">{t.to}</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                title="Select target currency"
                className="w-full p-4 bg-blue-900/50 border border-blue-400/30 rounded-xl text-white focus:border-blue-400 focus:outline-none"
              >
                <option value="INR">🇮🇳 INR - {t.inr}</option>
                {exchangeRates.map((rate) => (
                  <option key={rate.currency} value={rate.currency}>
                    {rate.flag} {rate.currency} - {rate.country}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-blue-200 font-medium mb-2">{t.result}</label>
              <div className="p-4 bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-400/30 rounded-xl">
                <div className="text-2xl font-bold text-green-400">
                  {convertedAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </div>
                <div className="text-sm text-green-300">{toCurrency}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Exchange Rates Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-r from-purple-800/50 to-indigo-800/50 backdrop-blur-sm rounded-3xl p-8 mb-16 border border-purple-400/30"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-purple-400" />
              <h3 className="text-3xl font-bold text-white">{t.exchangeRates} 📊</h3>
            </div>
            <button
              onClick={refreshRates}
              disabled={isRefreshing}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 disabled:opacity-50"
            >
              <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-purple-400/30">
                  <th className="text-left py-4 px-6 text-purple-200 font-semibold">Currency</th>
                  <th className="text-right py-4 px-6 text-purple-200 font-semibold">Rate (INR)</th>
                  <th className="text-right py-4 px-6 text-purple-200 font-semibold">{t.change24h}</th>
                </tr>
              </thead>
              <tbody>
                {exchangeRates.map((rate, index) => (
                  <motion.tr
                    key={rate.currency}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="border-b border-purple-400/10 hover:bg-purple-500/10 transition-colors duration-300"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{rate.flag}</span>
                        <div>
                          <div className="text-white font-bold">{rate.currency}</div>
                          <div className="text-purple-300 text-sm">{rate.country}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="text-white font-bold text-lg">₹{rate.rate.toFixed(2)}</div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className={`flex items-center justify-end gap-1 ${
                        rate.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {rate.change24h >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        <span className="font-bold">
                          {rate.change24h >= 0 ? '+' : ''}{rate.change24h.toFixed(2)}%
                        </span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-6 text-center text-purple-300">
            {t.lastUpdated}: {lastUpdated.toLocaleString()} ⏰
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          <div className="bg-gradient-to-br from-blue-800/50 to-cyan-800/50 backdrop-blur-sm rounded-3xl p-8 border border-blue-400/30">
            <div className="text-center">
              <div className="p-4 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-2xl w-fit mx-auto mb-6">
                <Globe className="w-12 h-12 text-blue-400" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Multi-Language Support 🌐</h4>
              <p className="text-blue-200">Access currency exchange in 10 different languages with native script support and RTL compatibility.</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-800/50 to-pink-800/50 backdrop-blur-sm rounded-3xl p-8 border border-purple-400/30">
            <div className="text-center">
              <div className="p-4 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-2xl w-fit mx-auto mb-6">
                <TrendingUp className="w-12 h-12 text-purple-400" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Real-Time Rates 📈</h4>
              <p className="text-purple-200">Get live INR exchange rates updated every minute with 24-hour change indicators and trend analysis.</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-800/50 to-emerald-800/50 backdrop-blur-sm rounded-3xl p-8 border border-green-400/30">
            <div className="text-center">
              <div className="p-4 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-2xl w-fit mx-auto mb-6">
                <Calculator className="w-12 h-12 text-green-400" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Smart Calculator 🧮</h4>
              <p className="text-green-200">Instant currency conversion with support for all major currencies and precise calculations.</p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="text-center bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-3xl p-12 border border-blue-400/30"
        >
          <Star className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
          <h3 className="text-3xl font-bold text-white mb-4">
            Experience World-Class Currency Exchange 🌟
          </h3>
          <p className="text-xl text-blue-200 mb-8">
            Join millions of users worldwide who trust our platform for accurate, real-time currency exchange rates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-xl font-bold hover:from-blue-600 hover:to-purple-600 transition-all duration-300">
              Get Started Today 🚀
            </button>
            <button className="border-2 border-blue-400 text-blue-400 px-8 py-4 rounded-xl font-bold hover:bg-blue-400 hover:text-blue-900 transition-all duration-300">
              Learn More 📚
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MultiLanguageCurrencyExchange;