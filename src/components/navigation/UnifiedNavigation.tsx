'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  BellIcon,
  UserCircleIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  SparklesIcon,
  CpuChipIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  HeartIcon,
  BriefcaseIcon,
  MapPinIcon,
  WrenchScrewdriverIcon,
  BookOpenIcon,
  PhoneIcon,
  StarIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

interface NavigationItem {
  label: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
  children?: NavigationItem[];
  description?: string;
  featured?: boolean;
  type?: 'link' | 'dropdown' | 'mega';
}

const navigationStructure: NavigationItem[] = [
  {
    label: 'Home',
    href: '/',
    icon: GlobeAltIcon,
    type: 'link'
  },
  {
    label: 'AI Tools',
    icon: SparklesIcon,
    badge: 'NEW',
    type: 'mega',
    children: [
      {
        label: 'AI Hub',
        href: '/ai-tools',
        description: 'Comprehensive AI-powered immigration tools',
        featured: true
      },
      {
        label: 'Eligibility Calculator',
        href: '/ai-tools/eligibility-calculator',
        description: 'Check your immigration eligibility instantly'
      },
      {
        label: 'Document Wizard',
        href: '/ai-tools/document-wizard',
        description: 'AI-powered document preparation assistant'
      },
      {
        label: 'Scam Detector',
        href: '/ai-tools/scam-detector',
        description: 'Protect yourself from immigration scams'
      },
      {
        label: 'AI Chatbot',
        href: '/ai-tools/chatbot',
        description: '24/7 AI immigration assistant'
      },
      {
        label: 'Immigration Calculator',
        href: '/ai-tools/immigration-calculator',
        description: 'Calculate your immigration timeline and costs'
      },
      {
        label: 'AI Innovations',
        href: '/ai-innovations',
        description: 'Latest AI developments in immigration'
      },
      {
        label: 'AI Intelligence',
        href: '/ai-intelligence',
        description: 'Advanced AI analytics and insights'
      }
    ]
  },
  {
    label: 'Services',
    icon: BuildingOfficeIcon,
    type: 'mega',
    children: [
      {
        label: 'All Services',
        href: '/services',
        description: 'Complete immigration services overview',
        featured: true
      },
      {
        label: 'Business Visa',
        href: '/services/business-visa',
        description: 'Business and investor immigration'
      },
      {
        label: 'Work Visa',
        href: '/services/work-visa',
        description: 'Employment-based immigration'
      },
      {
        label: 'Study Visa',
        href: '/services/study-visa',
        description: 'Student visa and education pathways'
      },
      {
        label: 'Family Visa',
        href: '/services/family-visa',
        description: 'Family reunification and sponsorship'
      },
      {
        label: 'Tourist Visa',
        href: '/services/tourist-visa',
        description: 'Visitor and tourist visas'
      },
      {
        label: 'Permanent Residence',
        href: '/services/permanent-residence',
        description: 'Permanent residency applications'
      },
      {
        label: 'Skilled Worker',
        href: '/services/skilled-worker',
        description: 'Skilled migration programs'
      },
      {
        label: 'Expert Consultation',
        href: '/consultation',
        description: 'One-on-one expert guidance'
      }
    ]
  },
  {
    label: 'Countries',
    icon: GlobeAltIcon,
    type: 'mega',
    children: [
      {
        label: 'All Countries',
        href: '/countries',
        description: 'Explore all immigration destinations',
        featured: true
      },
      {
        label: '🇨🇦 Canada',
        href: '/countries/canada',
        description: 'Express Entry, PNP, and more'
      },
      {
        label: '🇦🇺 Australia',
        href: '/countries/australia',
        description: 'SkillSelect and state nominations'
      },
      {
        label: '🇬🇧 United Kingdom',
        href: '/countries/uk',
        description: 'Points-based immigration system'
      },
      {
        label: '🇺🇸 United States',
        href: '/countries/usa',
        description: 'Work visas and green cards'
      },
      {
        label: '🇩🇪 Germany',
        href: '/countries/germany',
        description: 'EU Blue Card and work permits'
      },
      {
        label: '🇸🇬 Singapore',
        href: '/countries/singapore',
        description: 'Work passes and PR applications'
      },
      {
        label: '🇳🇿 New Zealand',
        href: '/countries/new-zealand',
        description: 'Skilled Migrant Category'
      },
      {
        label: '🇦🇪 UAE',
        href: '/countries/uae',
        description: 'Golden Visa and work permits'
      }
    ]
  },
  {
    label: 'Special',
    icon: StarIcon,
    type: 'dropdown',
    children: [
      {
        label: '💎 Quantum Wallet',
        href: '/special/quantum-wallet',
        description: 'Advanced blockchain wallet'
      },
      {
        label: '⭐ VANHSYA Difference',
        href: '/special/vanhsya-difference',
        description: 'What makes us unique'
      },
      {
        label: '🏆 Why Choose Us',
        href: '/special/why-choose-vanhsya',
        description: 'Our competitive advantages'
      },
      {
        label: '🎯 Referral Program',
        href: '/referral-program',
        description: 'Earn rewards for referrals'
      },
      {
        label: '🎲 Lucky Draw',
        href: '/lucky-draw',
        description: 'Win amazing prizes'
      },
      {
        label: '💳 EMI Payment',
        href: '/emi-payment',
        description: 'Flexible payment options'
      },
      {
        label: '💰 Earnings Wallet',
        href: '/earnings-wallet',
        description: 'Manage your earnings'
      }
    ]
  },
  {
    label: 'Tools',
    icon: WrenchScrewdriverIcon,
    type: 'dropdown',
    children: [
      {
        label: 'All Tools',
        href: '/tools',
        description: 'Complete toolkit for immigration'
      },
      {
        label: 'Eligibility Calculator',
        href: '/tools/eligibility-calculator',
        description: 'Check your eligibility'
      },
      {
        label: 'Document Checklist',
        href: '/tools/document-checklist',
        description: 'Required documents list'
      },
      {
        label: 'Scam Detector',
        href: '/tools/scam-detector',
        description: 'Verify legitimacy'
      },
      {
        label: 'Document Generator',
        href: '/tools/document-generator',
        description: 'Generate required documents'
      },
      {
        label: 'Visa Tracker',
        href: '/tools/visa-tracker',
        description: 'Track application status'
      },
      {
        label: 'Client Portal',
        href: '/portal/dashboard',
        description: 'Access your dashboard'
      }
    ]
  },
  {
    label: 'Success Stories',
    href: '/success-stories',
    icon: HeartIcon,
    type: 'link'
  },
  {
    label: 'About',
    href: '/about',
    icon: InformationCircleIcon,
    type: 'link'
  },
  {
    label: 'Contact',
    href: '/contact',
    icon: PhoneIcon,
    type: 'link'
  }
];

const UnifiedNavigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const handleDropdownToggle = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  const renderDropdownContent = (item: NavigationItem) => {
    if (item.type === 'mega') {
      return (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full left-0 w-screen max-w-4xl bg-white/95 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-2xl p-8 z-50"
          style={{ marginLeft: '-2rem' }}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {item.children?.map((child, index) => (
              <Link
                key={index}
                href={child.href!}
                className={`group p-4 rounded-xl transition-all duration-200 ${
                  child.featured 
                    ? 'bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    child.featured ? 'bg-purple-100' : 'bg-gray-100'
                  } group-hover:scale-110 transition-transform`}>
                    {child.icon && <child.icon className="w-5 h-5 text-purple-600" />}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                      {child.label}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {child.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      );
    }

    return (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute top-full left-0 bg-white/95 backdrop-blur-xl border border-gray-200/50 rounded-xl shadow-xl py-2 min-w-64 z-50"
      >
        {item.children?.map((child, index) => (
          <Link
            key={index}
            href={child.href!}
            className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
          >
            <div className="font-medium">{child.label}</div>
            {child.description && (
              <div className="text-sm text-gray-500 mt-1">{child.description}</div>
            )}
          </Link>
        ))}
      </motion.div>
    );
  };

  return (
    <>
      {/* Global Stats Bar */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-6 text-sm overflow-x-auto">
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="font-bold">99.2%</span>
              <span className="opacity-90">Success Rate</span>
            </div>
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="font-bold">50,000+</span>
              <span className="opacity-90">Visas Approved</span>
            </div>
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="font-bold">195+</span>
              <span className="opacity-90">Countries Served</span>
            </div>
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="font-bold">24/7</span>
              <span className="opacity-90">AI Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-200/50' 
          : 'bg-gradient-to-r from-purple-900/95 via-blue-900/95 to-green-900/95 backdrop-blur-xl'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/images/logo.png"
                alt="VANHSYA Global Migration"
                width={40}
                height={40}
                className="h-10 w-10 object-contain filter drop-shadow-lg group-hover:scale-110 transition-transform"
                priority
              />
              <div className={`font-bold text-xl tracking-tight transition-colors ${
                isScrolled ? 'text-purple-700' : 'text-white'
              }`}>
                VANHSYA
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navigationStructure.map((item, index) => (
                <div key={index} className="relative">
                  {item.type === 'link' ? (
                    <Link
                      href={item.href!}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                        pathname === item.href
                          ? 'bg-purple-100 text-purple-700 border-2 border-purple-200'
                          : isScrolled
                          ? 'text-gray-700 hover:text-purple-700 hover:bg-purple-50'
                          : 'text-white/90 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {item.icon && <item.icon className="w-4 h-4" />}
                      {item.label}
                      {item.badge && (
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  ) : (
                    <>
                      <button
                        onMouseEnter={() => setActiveDropdown(item.label)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                          isScrolled
                            ? 'text-gray-700 hover:text-purple-700 hover:bg-purple-50'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {item.icon && <item.icon className="w-4 h-4" />}
                        {item.label}
                        {item.badge && (
                          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                            {item.badge}
                          </span>
                        )}
                        <ChevronDownIcon className="w-4 h-4" />
                      </button>

                      <AnimatePresence>
                        {activeDropdown === item.label && (
                          <div
                            onMouseEnter={() => setActiveDropdown(item.label)}
                            onMouseLeave={() => setActiveDropdown(null)}
                          >
                            {renderDropdownContent(item)}
                          </div>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  isScrolled
                    ? 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
                aria-label="Search"
                title="Search"
              >
                <MagnifyingGlassIcon className="w-5 h-5" />
              </button>

              {/* Get Started Button */}
              <Link
                href="/consultation"
                className="hidden md:flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <SparklesIcon className="w-4 h-4" />
                Get Started
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-2 rounded-lg transition-colors ${
                  isScrolled
                    ? 'text-gray-600 hover:text-purple-600'
                    : 'text-white hover:text-white/80'
                }`}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                title={isOpen ? "Close menu" : "Open menu"}
              >
                {isOpen ? (
                  <XMarkIcon className="w-6 h-6" />
                ) : (
                  <Bars3Icon className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-200"
            >
              <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
                {navigationStructure.map((item, index) => (
                  <div key={index}>
                    {item.type === 'link' ? (
                      <Link
                        href={item.href!}
                        className="flex items-center gap-3 px-3 py-3 text-gray-700 font-medium hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.icon && <item.icon className="w-5 h-5" />}
                        {item.label}
                        {item.badge && (
                          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    ) : (
                      <div>
                        <button
                          onClick={() => handleDropdownToggle(item.label)}
                          className="flex items-center justify-between w-full px-3 py-3 text-gray-700 font-medium hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            {item.icon && <item.icon className="w-5 h-5" />}
                            {item.label}
                            {item.badge && (
                              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <ChevronDownIcon 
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
                              className="ml-8 mt-2 space-y-1"
                            >
                              {item.children?.map((child, childIndex) => (
                                <Link
                                  key={childIndex}
                                  href={child.href!}
                                  className="block px-3 py-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-md transition-colors"
                                  onClick={() => setIsOpen(false)}
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                ))}

                {/* Mobile CTA */}
                <div className="pt-4 border-t border-gray-200">
                  <Link
                    href="/consultation"
                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    <SparklesIcon className="w-4 h-4" />
                    Get Started
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg"
            >
              <div className="max-w-7xl mx-auto px-4 py-4">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search pages, services, countries..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    autoFocus
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default UnifiedNavigation;