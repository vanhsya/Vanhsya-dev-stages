'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Bars3Icon, XMarkIcon, ChevronDownIcon, GlobeAltIcon } from '@heroicons/react/24/outline';
import CurrencySelector from './CurrencySelector';

// Language interface and data
interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' }
];

// Translations
const translations: Record<string, Record<string, string>> = {
  en: {
    home: 'Home',
    'ai-tools': 'AI Tools',
    services: 'Services',
    countries: 'Countries',
    referrals: 'Referrals',
    earnings: 'Earnings',
    'emi-plans': 'EMI Plans',
    'lucky-draw': 'Lucky Draw',
    'my-journey': 'My Journey',
    'success-stories': 'Success Stories',
    blog: 'Blog',
    about: 'About',
    contact: 'Contact',
    getStarted: 'Get Started'
  },
  es: {
    home: 'Inicio',
    'ai-tools': 'Herramientas IA',
    services: 'Servicios',
    countries: 'Países',
    referrals: 'Referencias',
    earnings: 'Ganancias',
    'emi-plans': 'Planes EMI',
    'lucky-draw': 'Sorteo',
    'my-journey': 'Mi Viaje',
    'success-stories': 'Casos de Éxito',
    blog: 'Blog',
    about: 'Acerca de',
    contact: 'Contacto',
    getStarted: 'Comenzar'
  }
};

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[0]);
  const [showLangSelector, setShowLangSelector] = useState(false);

  // Global stats
  const stats = {
    successRate: 96.8,
    visasApproved: 12847,
    clientsServed: 15623,
    countriesServed: 45
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('vanhsya-language');
    if (saved) {
      const language = languages.find(l => l.code === saved);
      if (language) setSelectedLanguage(language);
    }
  }, []);

  const translate = (key: string) => {
    return translations[selectedLanguage.code]?.[key] || translations.en[key] || key;
  };

  const handleLanguageChange = (language: Language) => {
    setSelectedLanguage(language);
    localStorage.setItem('vanhsya-language', language.code);
    setShowLangSelector(false);
  };

  // Enhanced navigation structure with dropdowns
  const navigationItems = [
    { 
      href: "/", 
      label: translate("home"),
      type: "link"
    },
    {
      label: translate("ai-tools"),
      type: "dropdown",
      children: [
        { href: "/ai-tools", label: "AI Tools Hub" },
        { href: "/ai-tools/eligibility-calculator", label: "Eligibility Calculator" },
        { href: "/ai-tools/document-wizard", label: "Document Wizard" },
        { href: "/ai-tools/scam-detector", label: "Scam Detector" },
        { href: "/ai-tools/chatbot", label: "AI Chatbot" },
        { href: "/ai-tools/immigration-calculator", label: "Immigration Calculator" },
        { href: "/ai-innovations", label: "AI Innovations" },
        { href: "/ai-intelligence", label: "AI Intelligence" }
      ]
    },
    {
      label: translate("services"),
      type: "dropdown", 
      children: [
        { href: "/services", label: "All Services" },
        { href: "/services/business-visa", label: "Business Visa" },
        { href: "/services/tourist-visa", label: "Tourist Visa" },
        { href: "/services/work-visa", label: "Work Visa" },
        { href: "/services/study-visa", label: "Study Visa" },
        { href: "/services/family-visa", label: "Family Visa" },
        { href: "/services/permanent-residence", label: "Permanent Residence" },
        { href: "/services/skilled-worker", label: "Skilled Worker" },
        { href: "/consultation", label: "Expert Consultation" }
      ]
    },
    {
      label: translate("countries"),
      type: "dropdown",
      children: [
        { href: "/countries", label: "All Countries" },
        { href: "/countries/canada", label: "🇨🇦 Canada" },
        { href: "/countries/australia", label: "🇦🇺 Australia" },
        { href: "/countries/uk", label: "🇬🇧 United Kingdom" },
        { href: "/countries/usa", label: "🇺🇸 United States" },
        { href: "/countries/germany", label: "🇩🇪 Germany" },
        { href: "/countries/singapore", label: "🇸🇬 Singapore" },
        { href: "/countries/new-zealand", label: "🇳🇿 New Zealand" },
        { href: "/countries/uae", label: "🇦🇪 UAE" }
      ]
    },
    {
      label: "Special",
      type: "dropdown",
      children: [
        { href: "/special/quantum-wallet", label: "💎 Quantum Wallet" },
        { href: "/special/vanhsya-difference", label: "⭐ VANHSYA Difference" },
        { href: "/special/why-choose-vanhsya", label: "🏆 Why Choose Us" },
        { href: "/referral-program", label: "🎯 Referral Program" },
        { href: "/lucky-draw", label: "🎲 Lucky Draw" },
        { href: "/emi-payment", label: "💳 EMI Payment" },
        { href: "/earnings-wallet", label: "💰 Earnings Wallet" }
      ]
    },
    {
      label: "Tools",
      type: "dropdown",
      children: [
        { href: "/tools", label: "All Tools" },
        { href: "/tools/eligibility-calculator", label: "Eligibility Calculator" },
        { href: "/tools/document-checklist", label: "Document Checklist" },
        { href: "/tools/scam-detector", label: "Scam Detector" },
        { href: "/tools/document-generator", label: "Document Generator" },
        { href: "/tools/visa-tracker", label: "Visa Tracker" },
        { href: "/portal/dashboard", label: "Client Portal" }
      ]
    },
    { href: "/success-stories", label: translate("success-stories"), type: "link" },
    { href: "/about", label: translate("about"), type: "link" },
    { href: "/contact", label: translate("contact"), type: "link" }
  ];

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <>
      {/* Global Stats Bar */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-6 text-sm overflow-x-auto">
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="font-bold">{stats.successRate}%</span>
              <span className="opacity-90">Success Rate</span>
            </div>
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="font-bold">{stats.visasApproved.toLocaleString()}</span>
              <span className="opacity-90">Visas Approved</span>
            </div>
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="font-bold">{stats.clientsServed.toLocaleString()}</span>
              <span className="opacity-90">Clients Served</span>
            </div>
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="font-bold">{stats.countriesServed}</span>
              <span className="opacity-90">Countries</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/98 backdrop-blur-lg shadow-xl border-b-2 border-purple-100' 
          : 'bg-gradient-to-r from-[#6a1b9a] via-[#9c27b0] to-[#ba68c8] shadow-lg'
      }`}>
        <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-4 lg:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center transition-all hover:scale-105 duration-300">
            <div className="relative flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="VANHSYA Global Migration"
                width={45}
                height={45}
                className="h-10 w-10 object-contain filter drop-shadow-lg"
                priority
              />
              <div className={`font-bold text-xl tracking-tight ${
                isScrolled ? 'text-purple-700' : 'text-white'
              }`}>
                VANHSYA
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex gap-1 items-center">
            {navigationItems.slice(0, 7).map((item, index) => (
              <div key={index} className="relative">
                {item.type === "link" ? (
                  <Link 
                    href={item.href!} 
                    className={`text-sm font-semibold transition-all hover:scale-105 px-4 py-2.5 rounded-xl border-2 border-transparent ${
                      isScrolled 
                        ? 'text-gray-700 hover:text-purple-700 hover:bg-purple-50 hover:border-purple-200' 
                        : 'text-white/90 hover:text-white hover:bg-white/15 hover:border-white/20'
                    }`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <button
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                      className={`text-sm font-semibold transition-all hover:scale-105 px-4 py-2.5 rounded-xl flex items-center gap-2 border-2 border-transparent ${
                        isScrolled 
                          ? 'text-gray-700 hover:text-purple-700 hover:bg-purple-50 hover:border-purple-200' 
                          : 'text-white/90 hover:text-white hover:bg-white/15 hover:border-white/20'
                      } ${openDropdown === item.label ? (isScrolled ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-white/15 text-white border-white/20') : ''}`}
                    >
                      {item.label}
                      <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${openDropdown === item.label ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {openDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95, y: -10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: -10 }}
                          onMouseEnter={() => setOpenDropdown(item.label)}
                          onMouseLeave={() => setOpenDropdown(null)}
                          className="absolute top-12 left-0 bg-white rounded-xl shadow-2xl border border-gray-100 py-3 w-72 z-50 backdrop-blur-sm"
                          style={{
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)'
                          }}
                        >
                          <div className="px-4 py-2 border-b border-gray-100 mb-2">
                            <h3 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">
                              {item.label}
                            </h3>
                          </div>
                          {item.children?.map((child, childIndex) => (
                            <Link
                              key={childIndex}
                              href={child.href}
                              className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-700 transition-all duration-200 font-medium border-l-2 border-transparent hover:border-purple-500 hover:pl-6"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </div>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLangSelector(!showLangSelector)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all border-2 border-transparent ${
                  isScrolled 
                    ? 'bg-gray-100 hover:bg-gray-200 text-gray-700 hover:border-gray-300' 
                    : 'bg-white/15 hover:bg-white/25 text-white hover:border-white/30'
                }`}
              >
                <span className="text-lg">{selectedLanguage.flag}</span>
                <span className="text-sm font-semibold hidden sm:block">{selectedLanguage.code.toUpperCase()}</span>
                <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${showLangSelector ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showLangSelector && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    className="absolute top-14 right-0 bg-white rounded-xl shadow-2xl border border-gray-100 py-3 w-56 z-50"
                    style={{
                      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                    }}
                  >
                    <div className="px-4 py-2 border-b border-gray-100 mb-2">
                      <div className="flex items-center gap-2 text-gray-700">
                        <GlobeAltIcon className="w-5 h-5 text-purple-600" />
                        <span className="font-semibold text-sm uppercase tracking-wide">Language</span>
                      </div>
                    </div>
                    {languages.map((language) => (
                      <button
                        key={language.code}
                        onClick={() => handleLanguageChange(language)}
                        className={`w-full px-4 py-3 text-left hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 transition-all duration-200 flex items-center gap-3 font-medium border-l-2 border-transparent hover:border-purple-500 hover:pl-6 ${
                          selectedLanguage.code === language.code ? 'bg-purple-50 text-purple-700 border-purple-500 pl-6' : 'text-gray-700'
                        }`}
                      >
                        <span className="text-xl">{language.flag}</span>
                        <span>{language.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Currency Selector */}
            <CurrencySelector variant="icon-only" className="hidden sm:block" />

            {/* CTA Button */}
            <Link 
              href="/consultation" 
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all hover:scale-105 shadow-lg hover:shadow-xl ${
                isScrolled 
                  ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white hover:from-purple-700 hover:to-purple-600 border-2 border-purple-200' 
                  : 'bg-white text-purple-700 hover:bg-gray-100 border-2 border-white/20'
              }`}
            >
              {translate('getStarted')}
            </Link>

            {/* Mobile menu button */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden ${isScrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {isOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white shadow-lg border-t border-gray-200"
            >
              <div className="px-4 py-4 space-y-2">
                {navigationItems.map((item, index) => (
                  <div key={index}>
                    {item.type === "link" ? (
                      <Link 
                        href={item.href!}
                        className="block px-3 py-2 text-gray-800 font-medium hover:bg-purple-50 hover:text-purple-700 rounded-md transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <div>
                        <button
                          onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                          className="w-full flex items-center justify-between px-3 py-2 text-gray-800 font-medium hover:bg-purple-50 hover:text-purple-700 rounded-md transition-colors"
                        >
                          {item.label}
                          <ChevronDownIcon className={`w-4 h-4 transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`} />
                        </button>
                        {openDropdown === item.label && (
                          <div className="ml-4 mt-2 space-y-1">
                            {item.children?.map((child, childIndex) => (
                              <Link
                                key={childIndex}
                                href={child.href}
                                className="block px-3 py-2 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-700 rounded-md transition-colors"
                                onClick={() => setIsOpen(false)}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                
                {/* Mobile Language & Currency */}
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-600">Language & Currency</span>
                  </div>
                  <div className="flex gap-2">
                    <CurrencySelector variant="minimal" className="flex-1" />
                    <button
                      onClick={() => setShowLangSelector(!showLangSelector)}
                      className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg"
                    >
                      <span>{selectedLanguage.flag}</span>
                      <span className="text-sm">{selectedLanguage.name}</span>
                    </button>
                  </div>
                </div>
                
                <Link 
                  href="/consultation" 
                  className="block px-3 py-2 mt-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-medium rounded-md text-center"
                  onClick={() => setIsOpen(false)}
                >
                  {translate('getStarted')}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
