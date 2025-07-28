'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  Globe, 
  Briefcase, 
  Bot,
  FileText,
  Phone,
  Scale,
  ArrowRight,
  CheckCircle,
  Zap,
  Target,
  Gift,
  MessageSquare
} from 'lucide-react';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function SiteMapPage() {
  const sections = [
    {
      title: "Main Pages",
      description: "Core pages of the VANHSYA website",
      icon: Home,
      color: "from-blue-500/20 to-cyan-500/20 border-blue-400/30 text-blue-400",
      pages: [
        { name: "Home", href: "/", description: "Landing page with overview of all services" },
        { name: "About Us", href: "/about", description: "Company history, mission, and team information" },
        { name: "Why Choose Us", href: "/why-choose-us", description: "Reasons to choose VANHSYA for immigration" },
        { name: "Team", href: "/team", description: "Meet our immigration experts and consultants" },
        { name: "Sitemap", href: "/sitemap-page", description: "Complete website navigation guide" }
      ]
    },
    {
      title: "Immigration Services", 
      description: "Comprehensive visa and immigration services",
      icon: Briefcase,
      color: "from-green-500/20 to-emerald-500/20 border-green-400/30 text-green-400",
      pages: [
        { name: "All Services", href: "/services", description: "Complete overview of immigration services" },
        { name: "Work Visa", href: "/services/work-visa", description: "Professional work permits and employment visas" },
        { name: "Study Visa", href: "/services/study-visa", description: "Student visas and education permits" },
        { name: "Tourist Visa", href: "/services/tourist-visa", description: "Travel and tourism visa services" },
        { name: "Family Visa", href: "/services/family-visa", description: "Family reunification and spouse visas" },
        { name: "Business Visa", href: "/services/business-visa", description: "Business and investor visa programs" },
        { name: "Permanent Residence", href: "/services/permanent-residence", description: "PR and citizenship pathways" },
        { name: "Flight Booking", href: "/services/flight-booking", description: "Travel booking and accommodation" },
        { name: "Skilled Worker", href: "/services/skilled-worker", description: "Skilled worker visa programs" },
        { name: "Business Investor", href: "/services/business-investor", description: "Investor and entrepreneur visas" },
        { name: "Family Reunification", href: "/services/family-reunification", description: "Family sponsorship programs" },
        { name: "Study Abroad", href: "/services/study-abroad", description: "International study programs" },
        { name: "Employer Solutions", href: "/services/employer-solutions", description: "Corporate immigration services" },
        { name: "Consultation", href: "/consultation", description: "Expert consultation services" },
        { name: "Consultation Booking", href: "/consultation-booking", description: "Schedule consultation appointments" }
      ]
    },
    {
      title: "Countries & Destinations",
      description: "Immigration opportunities by country",
      icon: Globe,
      color: "from-purple-500/20 to-pink-500/20 border-purple-400/30 text-purple-400",
      pages: [
        { name: "All Countries", href: "/countries", description: "Overview of all destination countries" },
        { name: "Canada", href: "/countries/canada", description: "Immigration to Canada - Express Entry, PNP" },
        { name: "Australia", href: "/countries/australia", description: "Australian PR and skilled migration" },
        { name: "USA", href: "/countries/usa", description: "US visas and green card programs" },
        { name: "United Kingdom", href: "/countries/uk", description: "UK visas and settlement programs" },
        { name: "Germany", href: "/countries/germany", description: "German work permits and EU Blue Card" },
        { name: "New Zealand", href: "/countries/new-zealand", description: "New Zealand residence and work visas" },
        { name: "UAE", href: "/countries/uae", description: "UAE golden visa and residence permits" },
        { name: "Singapore", href: "/countries/singapore", description: "Singapore PR and employment passes" }
      ]
    },
    {
      title: "AI-Powered Tools",
      description: "Intelligent immigration assistance tools",
      icon: Bot,
      color: "from-orange-500/20 to-red-500/20 border-orange-400/30 text-orange-400",
      pages: [
        { name: "All AI Tools", href: "/ai-tools", description: "Complete suite of AI immigration tools" },
        { name: "AI Chatbot", href: "/ai-tools/chatbot", description: "24/7 AI immigration assistant" },
        { name: "Eligibility Calculator", href: "/ai-tools/eligibility", description: "Check your immigration eligibility" },
        { name: "Eligibility Checker", href: "/ai-tools/eligibility-checker", description: "Advanced eligibility verification" },
        { name: "Document Wizard", href: "/ai-tools/document-wizard", description: "AI-powered document preparation" },
        { name: "Checklist Assistant", href: "/ai-tools/checklist-assistant", description: "Personalized application checklists" },
        { name: "Scam Detector", href: "/ai-tools/scam-detector", description: "Protect against immigration fraud" },
        { name: "Scam Shield", href: "/ai-tools/scam-shield", description: "Advanced fraud protection system" },
        { name: "Migration Assistant", href: "/ai-tools/migration-assistant", description: "Complete migration planning tool" },
        { name: "Immigration Calculator", href: "/ai-tools/immigration-calculator", description: "Calculate immigration scores" },
        { name: "AI Innovations", href: "/ai-innovations", description: "Latest AI technology features" },
        { name: "AI Intelligence", href: "/ai-intelligence", description: "Smart immigration insights" },
        { name: "AI Showcase", href: "/ai-showcase", description: "Demonstration of AI capabilities" },
        { name: "AI Tools Showcase", href: "/ai-tools-showcase", description: "Featured AI tool demonstrations" },
        { name: "AI Features", href: "/ai-features", description: "Complete AI feature overview" },
        { name: "AI Chat Feature", href: "/ai-features/chatbot", description: "Advanced AI chat assistant" },
        { name: "AI Scam Shield", href: "/ai-features/scam-shield", description: "AI-powered scam protection" },
        { name: "Employer Connect AI", href: "/ai-features/employer-connect", description: "AI employer matching system" }
      ]
    },
    {
      title: "Programs & Rewards",
      description: "Special programs and client benefits",
      icon: Gift,
      color: "from-pink-500/20 to-rose-500/20 border-pink-400/30 text-pink-400",
      pages: [
        { name: "All Programs", href: "/programs", description: "Overview of reward programs" },
        { name: "Referral Program", href: "/referral-program", description: "Earn rewards for referrals" },
        { name: "Referral System", href: "/referral", description: "Complete referral management" },
        { name: "Lucky Draw", href: "/lucky-draw", description: "Monthly prize draws for clients" },
        { name: "Lottery Voucher", href: "/lottery-voucher", description: "Special lottery participation vouchers" },
        { name: "EMI Payment", href: "/emi-payment", description: "Flexible payment options" },
        { name: "Quantum Wallet", href: "/special/quantum-wallet", description: "Advanced digital wallet system" },
        { name: "Earnings Wallet", href: "/earnings-wallet", description: "Track earnings and rewards" },
        { name: "My Journey", href: "/my-journey", description: "Personal immigration journey tracker" }
      ]
    },
    {
      title: "Special Features",
      description: "Unique VANHSYA advantages and features",
      icon: Zap,
      color: "from-yellow-500/20 to-amber-500/20 border-yellow-400/30 text-yellow-400",
      pages: [
        { name: "VANHSYA Difference", href: "/special/vanhsya-difference", description: "What makes us unique" },
        { name: "Why Choose VANHSYA", href: "/special/why-choose-vanhsya", description: "Reasons to choose our services" },
        { name: "VANHSYA Promise", href: "/special/vanhsya-promise", description: "Our commitment to clients" },
        { name: "Trust Badges", href: "/special/trust-badges", description: "Certifications and accreditations" },
        { name: "Testimonials", href: "/special/testimonials", description: "Client reviews and feedback" },
        { name: "Performance Dashboard", href: "/special/performance-dashboard", description: "Real-time performance metrics" },
        { name: "Enterprise Solutions", href: "/enterprise", description: "Corporate immigration services" }
      ]
    },
    {
      title: "Resources & Support",
      description: "Information and support resources", 
      icon: FileText,
      color: "from-teal-500/20 to-cyan-500/20 border-teal-400/30 text-teal-400",
      pages: [
        { name: "Blog", href: "/blog", description: "Immigration news, tips, and guides" },
        { name: "Resources", href: "/resources", description: "Guides, templates, and helpful materials" },
        { name: "Success Stories", href: "/success-stories", description: "Client success stories and testimonials" },
        { name: "FAQ", href: "/faq", description: "Frequently asked questions" },
        { name: "Tools", href: "/tools", description: "Various immigration calculation tools" },
        { name: "Eligibility Calculator", href: "/tools/eligibility-calculator", description: "Calculate your eligibility score" },
        { name: "Document Checklist", href: "/tools/document-checklist", description: "Required documents checker" },
        { name: "Document Generator", href: "/tools/document-generator", description: "Generate required documents" },
        { name: "Document Upload", href: "/tools/document-upload", description: "Secure document upload portal" },
        { name: "Visa Tracker", href: "/tools/visa-tracker", description: "Track your visa application" },
        { name: "Cost Calculator", href: "/tools/cost-calculator", description: "Calculate total immigration costs" },
        { name: "Eligibility Bot", href: "/tools/eligibility-bot", description: "AI-powered eligibility assistant" },
        { name: "Scam Detector Tool", href: "/scam-detector", description: "Standalone scam detection tool" },
        { name: "Migration Heatmap", href: "/migration-heatmap", description: "Global migration trends visualization" }
      ]
    },
    {
      title: "Contact & Support",
      description: "Get in touch and book consultations",
      icon: Phone,
      color: "from-indigo-500/20 to-blue-500/20 border-indigo-400/30 text-indigo-400",
      pages: [
        { name: "Contact Us", href: "/contact", description: "Multiple ways to get in touch" },
        { name: "Consultation", href: "/consultation", description: "Book a consultation with experts" },
        { name: "Complete Landing", href: "/complete-landing", description: "Comprehensive service overview" },
        { name: "Responsive Test", href: "/responsive-test", description: "Mobile compatibility testing" },
        { name: "Careers", href: "/careers", description: "Join our team opportunities" }
      ]
    },
    {
      title: "Portal & Dashboard",
      description: "Client portals and analytics dashboards",
      icon: Target,
      color: "from-emerald-500/20 to-green-500/20 border-emerald-400/30 text-emerald-400",
      pages: [
        { name: "Client Portal", href: "/portal", description: "Secure client login and dashboard" },
        { name: "Portal Dashboard", href: "/portal/dashboard", description: "Client dashboard overview" },
        { name: "Portal Analytics", href: "/portal/analytics", description: "Client analytics and insights" },
        { name: "Dashboard", href: "/dashboard", description: "Real-time analytics and monitoring" }
      ]
    },
    {
      title: "Legal & Policies",
      description: "Terms, privacy, and legal information",
      icon: Scale,
      color: "from-slate-500/20 to-gray-500/20 border-slate-400/30 text-slate-400",
      pages: [
        { name: "Privacy Policy", href: "/privacy", description: "How we protect your personal data" },
        { name: "Terms of Service", href: "/terms", description: "Terms and conditions of service" }
      ]
    }
  ];

  const stats = [
    { number: "102", label: "Total Pages" },
    { number: "8", label: "Main Sections" },
    { number: "18", label: "AI Tools" },
    { number: "16", label: "Countries" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-slate-950 to-neutral-900 text-white overflow-hidden">
      {/* Premium Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0">
          {/* Animated Quantum Particles */}
          {[...Array(60)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-purple-400 to-cyan-400"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
              }}
              animate={{
                y: [-20, -60, -20],
                opacity: [0.3, 0.8, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-cyan-900/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-neutral-950 to-neutral-950" />
      </div>
      
      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            {/* Premium Badge */}
            <motion.div
              className="inline-flex items-center gap-4 px-8 py-4 mb-8 rounded-full bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 border border-white/30 backdrop-blur-xl shadow-2xl"
              whileHover={{ scale: 1.05, y: -2 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Target className="w-6 h-6 text-cyan-400" />
              </motion.div>
              <span className="font-black text-lg text-white tracking-wide">COMPLETE WEBSITE NAVIGATION</span>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <Zap className="w-6 h-6 text-purple-400" />
              </motion.div>
            </motion.div>
            
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-none tracking-tight mb-8"
              style={{
                fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                textShadow: '0 0 30px rgba(6,182,212,0.5), 0 0 60px rgba(6,182,212,0.3)'
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              ALL VANHSYA
              <motion.span 
                className="block text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text"
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ backgroundSize: '200% 200%' }}
              >
                QUANTUM PAGES
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Explore every quantum-powered page and revolutionary service available on the VANHSYA platform. 
              From advanced immigration services to AI-powered tools, discover everything you need for your global mobility transformation.
            </motion.p>
          </motion.div>

          {/* Quantum Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={stat.label}
                className="relative group"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/20 group-hover:border-cyan-400/50 transition-all duration-300 shadow-lg group-hover:shadow-2xl group-hover:shadow-cyan-500/25">
                  <motion.div
                    className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-300 font-bold tracking-wide">{stat.label}</div>
                  
                  {/* Quantum Glow Effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quantum Sections Grid */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Quantum Navigation Sections
          </motion.h2>
          
          <div className="grid gap-8">
            {sections.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.15 }}
                whileHover={{ scale: 1.02 }}
                className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-white/20 hover:border-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-500"
              >
                {/* Section Header */}
                <motion.div 
                  className="flex items-center gap-6 mb-8"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="relative">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${section.color.split(' ')[0]} ${section.color.split(' ')[1]} border ${section.color.split(' ')[2]} group-hover:border-cyan-400/50 transition-all duration-300`}>
                      <section.icon className={`w-8 h-8 ${section.color.split(' ')[3]} group-hover:text-cyan-400 transition-colors duration-300`} />
                    </div>
                    {/* Quantum Glow */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/40 to-cyan-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
                  </div>
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2 group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                      {section.title}
                    </h2>
                    <p className="text-gray-300 text-lg">{section.description}</p>
                  </div>
                </motion.div>
                
                {/* Pages Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {section.pages.map((page, pageIndex) => (
                    <motion.div
                      key={page.href}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: sectionIndex * 0.1 + pageIndex * 0.05 }}
                      whileHover={{ scale: 1.03, y: -2 }}
                    >
                      <Link
                        href={page.href}
                        className="group/item block p-5 rounded-2xl bg-gradient-to-br from-white/5 to-white/2 border border-white/10 hover:border-cyan-400/40 hover:bg-gradient-to-br hover:from-purple-500/10 hover:to-cyan-500/10 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-bold text-white group-hover/item:bg-gradient-to-r group-hover/item:from-purple-400 group-hover/item:to-cyan-400 group-hover/item:bg-clip-text group-hover/item:text-transparent transition-all duration-300">
                            {page.name}
                          </h3>
                          <ArrowRight className="w-4 h-4 text-gray-400 group-hover/item:text-cyan-400 transform group-hover/item:translate-x-1 group-hover/item:scale-110 transition-all duration-300" />
                        </div>
                        <p className="text-sm text-gray-400 group-hover/item:text-gray-300 transition-colors duration-300 leading-relaxed">
                          {page.description}
                        </p>
                        
                        {/* Quantum Hover Effect */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 -z-10" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quantum Quick Actions */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative group bg-gradient-to-r from-purple-600/20 via-cyan-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-8 md:p-12 text-center border border-white/20 hover:border-purple-400/50 transition-all duration-500 overflow-hidden"
          >
            {/* Background Animation */}
            <div className="absolute inset-0 opacity-30">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    width: `${Math.random() * 2 + 1}px`,
                    height: `${Math.random() * 2 + 1}px`,
                  }}
                  animate={{
                    y: [-10, -30, -10],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>
            
            <div className="relative z-10">
              <motion.h2 
                className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                style={{ backgroundSize: '200% 200%' }}
              >
                Start Your Quantum Immigration Journey
              </motion.h2>
              <p className="text-xl md:text-2xl mb-10 text-gray-300 max-w-2xl mx-auto font-light">
                Ready to explore your quantum possibilities? Start with our most revolutionary tools and advanced services.
              </p>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/ai-tools/eligibility"
                    className="group block p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl border border-white/20 hover:border-green-400/50 hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                  >
                    <CheckCircle className="w-10 h-10 mx-auto mb-4 text-green-400 group-hover:scale-110 transition-transform duration-300" />
                    <div className="font-bold text-lg text-white group-hover:text-green-400 transition-colors">Check Quantum Eligibility</div>
                    <p className="text-sm text-gray-400 mt-2">AI-powered assessment</p>
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/consultation"
                    className="group block p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl border border-white/20 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                  >
                    <MessageSquare className="w-10 h-10 mx-auto mb-4 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                    <div className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">Book Quantum Consultation</div>
                    <p className="text-sm text-gray-400 mt-2">Expert guidance</p>
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/services"
                    className="group block p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl border border-white/20 hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                  >
                    <Zap className="w-10 h-10 mx-auto mb-4 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                    <div className="font-bold text-lg text-white group-hover:text-purple-400 transition-colors">View Quantum Services</div>
                    <p className="text-sm text-gray-400 mt-2">Premium solutions</p>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
