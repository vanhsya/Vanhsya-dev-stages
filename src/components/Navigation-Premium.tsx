'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Globe, 
  Users, 
  Award, 
  Shield, 
  Zap,
  Search,
  Phone,
  Mail
} from 'lucide-react';

interface NavigationItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: Array<{
    label: string;
    href: string;
    description?: string;
    icon?: React.ComponentType<any>;
  }>;
}

const navigationItems: NavigationItem[] = [
  {
    label: 'Services',
    href: '/services',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Study Visa', href: '/services/study-visa', description: 'Student visa applications', icon: Award },
      { label: 'Work Visa', href: '/services/work-visa', description: 'Work permit assistance', icon: Users },
      { label: 'Tourist Visa', href: '/services/tourist-visa', description: 'Tourism visa support', icon: Globe },
      { label: 'Family Visa', href: '/services/family-visa', description: 'Family reunification', icon: Shield },
      { label: 'Business Visa', href: '/services/business-visa', description: 'Business immigration', icon: Zap },
      { label: 'Permanent Residence', href: '/services/permanent-residence', description: 'PR applications', icon: Award }
    ]
  },
  {
    label: 'Countries',
    href: '/countries',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Canada', href: '/countries/canada', description: 'Immigration to Canada' },
      { label: 'Australia', href: '/countries/australia', description: 'Australian immigration' },
      { label: 'United Kingdom', href: '/countries/uk', description: 'UK visa services' },
      { label: 'United States', href: '/countries/usa', description: 'US immigration' },
      { label: 'Germany', href: '/countries/germany', description: 'German visa assistance' },
      { label: 'New Zealand', href: '/countries/new-zealand', description: 'NZ immigration' }
    ]
  },
  {
    label: 'AI Tools',
    href: '/ai-tools',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Eligibility Calculator', href: '/ai-tools/eligibility', description: 'Check your eligibility', icon: Zap },
      { label: 'Points Calculator', href: '/ai-tools/points', description: 'Calculate immigration points', icon: Award },
      { label: 'Document Checker', href: '/ai-tools/documents', description: 'Verify your documents', icon: Shield },
      { label: 'Cost Calculator', href: '/ai-tools/cost', description: 'Estimate costs', icon: Globe }
    ]
  },
  {
    label: 'Success Stories',
    href: '/success-stories'
  },
  {
    label: 'About',
    href: '/about'
  },
  {
    label: 'Blog',
    href: '/blog'
  }
];

const NavigationPremium: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0"
          >
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">V</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-xl font-bold text-gray-900">VANHSYA</div>
                <div className="text-sm text-gray-600">Immigration Experts</div>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <div key={item.label} className="relative">
                {item.hasDropdown ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors">
                      <span>{item.label}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                        >
                          <div className="p-4">
                            {item.dropdownItems?.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.label}
                                href={dropdownItem.href}
                                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                              >
                                {dropdownItem.icon && (
                                  <dropdownItem.icon className="w-5 h-5 text-blue-600 mt-0.5" />
                                )}
                                <div>
                                  <div className="font-medium text-gray-900">
                                    {dropdownItem.label}
                                  </div>
                                  {dropdownItem.description && (
                                    <div className="text-sm text-gray-600">
                                      {dropdownItem.description}
                                    </div>
                                  )}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <button 
              className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors"
              title="Search"
              aria-label="Open search"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-6 space-y-4">
              {navigationItems.map((item) => (
                <div key={item.label}>
                  {item.hasDropdown ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="flex items-center justify-between w-full text-left text-gray-700 font-medium py-2"
                      >
                        <span>{item.label}</span>
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform ${
                            activeDropdown === item.label ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                      
                      <AnimatePresence>
                        {activeDropdown === item.label && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="ml-4 mt-2 space-y-2"
                          >
                            {item.dropdownItems?.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.label}
                                href={dropdownItem.href}
                                className="block text-gray-600 py-2 hover:text-blue-600 transition-colors"
                                onClick={() => setIsOpen(false)}
                              >
                                {dropdownItem.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block text-gray-700 font-medium py-2 hover:text-blue-600 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              
              <div className="pt-4 border-t border-gray-200">
                <Link
                  href="/contact"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center px-6 py-3 rounded-lg font-medium transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default NavigationPremium;