'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plane, 
  Globe, 
  Users, 
  GraduationCap, 
  Heart, 
  Award, 
  Briefcase, 
  Star,
  Clock,
  CheckCircle,
  ArrowRight,
  Handshake,
  Target
} from 'lucide-react';

interface Country {
  name: string;
  flag: string;
  code: string;
  opportunities: string[];
  benefits: string[];
}

interface StudentProgram {
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string[];
  eligibility: string[];
}

const countries: Country[] = [
  {
    name: 'United States',
    flag: '🇺🇸',
    code: 'US',
    opportunities: ['Student Visa Services', 'Work Permit Assistance', 'Green Card Processing', 'Business Immigration'],
    benefits: ['Fast Processing', 'Expert Guidance', '24/7 Support', 'Success Guarantee']
  },
  {
    name: 'Canada',
    flag: '🇨🇦',
    code: 'CA',
    opportunities: ['Express Entry', 'Provincial Nominee Program', 'Study Permits', 'Work Permits'],
    benefits: ['High Success Rate', 'Comprehensive Support', 'Document Preparation', 'Interview Training']
  },
  {
    name: 'Australia',
    flag: '🇦🇺',
    code: 'AU',
    opportunities: ['Skilled Migration', 'Student Visas', 'Partner Visas', 'Business Visas'],
    benefits: ['Points Assessment', 'Skills Recognition', 'Job Market Insights', 'Settlement Support']
  },
  {
    name: 'United Kingdom',
    flag: '🇬🇧',
    code: 'UK',
    opportunities: ['Tier 2 Work Visa', 'Student Visa', 'Investor Visa', 'Family Reunion'],
    benefits: ['Legal Compliance', 'Document Verification', 'Application Tracking', 'Post-Arrival Support']
  },
  {
    name: 'Germany',
    flag: '🇩🇪',
    code: 'DE',
    opportunities: ['EU Blue Card', 'Student Visa', 'Job Seeker Visa', 'Family Reunification'],
    benefits: ['Language Support', 'Job Placement', 'Cultural Integration', 'Legal Assistance']
  },
  {
    name: 'New Zealand',
    flag: '🇳🇿',
    code: 'NZ',
    opportunities: ['Skilled Migrant Category', 'Work to Residence', 'Student Visa', 'Investor Visa'],
    benefits: ['Personalized Service', 'Market Knowledge', 'Network Access', 'Ongoing Support']
  }
];

const studentPrograms: StudentProgram[] = [
  {
    title: 'Job Seeking Assistance',
    description: 'Comprehensive job search support through our global community network',
    icon: <Briefcase className="w-8 h-8" />,
    benefits: [
      'Resume optimization and review',
      'Interview preparation and mock sessions',
      'Industry-specific job matching',
      'Networking opportunities with professionals',
      'Salary negotiation guidance',
      'Career counseling sessions'
    ],
    eligibility: [
      'Currently enrolled students',
      'Recent graduates (within 2 years)',
      'Active community participation',
      'Completed profile verification'
    ]
  },
  {
    title: 'Monthly Scholarship Program',
    description: 'Supporting 5 financially struggling students every month with educational funding',
    icon: <GraduationCap className="w-8 h-8" />,
    benefits: [
      'Up to $5,000 monthly scholarship',
      'Tuition fee assistance',
      'Living expense support',
      'Academic mentorship program',
      'Career guidance and counseling',
      'Alumni network access'
    ],
    eligibility: [
      'Demonstrated financial need',
      'Academic excellence (GPA 3.5+)',
      'Community service involvement',
      'Essay submission required',
      'Reference letters from educators'
    ]
  },
  {
    title: 'Community Contribution Program',
    description: 'Enable public contributions to support student sponsorships and educational initiatives',
    icon: <Heart className="w-8 h-8" />,
    benefits: [
      'Tax-deductible contributions',
      'Transparent fund allocation',
      'Regular impact reports',
      'Direct student interaction',
      'Recognition programs',
      'Corporate partnership opportunities'
    ],
    eligibility: [
      'Open to all individuals and organizations',
      'Minimum contribution: $10',
      'Verified payment methods',
      'Commitment to educational support'
    ]
  }
];

const VanhsyaImmigrationStore: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]);
  const [contributionAmount, setContributionAmount] = useState<string>('100');
  const [launchCountdown, setLaunchCountdown] = useState({
    days: 45,
    hours: 12,
    minutes: 30,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setLaunchCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-20 w-80 h-80 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-gradient-to-r from-teal-400 to-emerald-500 rounded-full blur-3xl animate-pulse" />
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
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-emerald-400/30">
            <Plane className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-200 font-semibold">🌍 Global Immigration Services</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Vanhsya Immigration Store
            </span>
          </h2>
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm px-8 py-4 rounded-2xl mb-6 border border-orange-400/30">
            <Clock className="w-6 h-6 text-orange-400" />
            <span className="text-2xl font-bold text-orange-200">Coming Soon! 🚀</span>
          </div>
          <p className="text-xl text-emerald-200 max-w-4xl mx-auto">
            Your gateway to global opportunities with comprehensive immigration services, 
            student support programs, and worldwide partnership opportunities 🌟
          </p>
        </motion.div>

        {/* Launch Countdown */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-r from-emerald-800/50 to-teal-800/50 backdrop-blur-sm rounded-3xl p-8 mb-16 border border-emerald-400/30"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">Launch Countdown ⏰</h3>
            <p className="text-emerald-200">Get ready for the most comprehensive immigration platform</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {[
              { label: 'Days', value: launchCountdown.days },
              { label: 'Hours', value: launchCountdown.hours },
              { label: 'Minutes', value: launchCountdown.minutes },
              { label: 'Seconds', value: launchCountdown.seconds }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gradient-to-br from-emerald-600/30 to-teal-600/30 backdrop-blur-sm rounded-2xl p-6 border border-emerald-400/20"
              >
                <div className="text-4xl font-bold text-emerald-400 mb-2">
                  {item.value.toString().padStart(2, '0')}
                </div>
                <div className="text-emerald-200 font-medium">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Partnership Opportunities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-teal-400/30">
              <Handshake className="w-5 h-5 text-teal-400" />
              <span className="text-teal-200 font-semibold">🤝 Global Partnerships</span>
            </div>
            <h3 className="text-4xl font-bold text-white mb-4">
              Partnership Opportunities Open to All Countries 🌍
            </h3>
            <p className="text-xl text-teal-200 max-w-3xl mx-auto">
              Join our global network and help us serve immigrants worldwide with comprehensive support services
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {countries.map((country, index) => (
              <motion.div
                key={country.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onClick={() => setSelectedCountry(country)}
                className={`cursor-pointer transition-all duration-300 ${
                  selectedCountry.code === country.code
                    ? 'bg-gradient-to-br from-teal-600/50 to-emerald-600/50 border-teal-400'
                    : 'bg-gradient-to-br from-teal-800/30 to-emerald-800/30 border-teal-400/30 hover:border-teal-400/50'
                } backdrop-blur-sm rounded-2xl p-6 border-2`}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">{country.flag}</div>
                  <h4 className="text-xl font-bold text-white mb-3">{country.name}</h4>
                  <div className="space-y-2">
                    {country.opportunities.slice(0, 2).map((opportunity, idx) => (
                      <div key={idx} className="text-sm text-teal-200 bg-teal-500/20 rounded-lg px-3 py-1">
                        {opportunity}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-teal-300 text-sm">
                    +{country.opportunities.length - 2} more services
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Selected Country Details */}
          <motion.div
            key={selectedCountry.code}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-gradient-to-r from-teal-800/50 to-emerald-800/50 backdrop-blur-sm rounded-3xl p-8 border border-teal-400/30"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">{selectedCountry.flag}</span>
              <div>
                <h4 className="text-3xl font-bold text-white">{selectedCountry.name}</h4>
                <p className="text-teal-200">Partnership Opportunities & Services</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-teal-400" />
                  Available Services
                </h5>
                <div className="space-y-3">
                  {selectedCountry.opportunities.map((opportunity, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                      <span className="text-teal-200">{opportunity}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h5 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  Partnership Benefits
                </h5>
                <div className="space-y-3">
                  {selectedCountry.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                      <span className="text-teal-200">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Student Support Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-cyan-400/30">
              <GraduationCap className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-200 font-semibold">🎓 Student Support Programs</span>
            </div>
            <h3 className="text-4xl font-bold text-white mb-4">
              Empowering Students Worldwide 📚
            </h3>
            <p className="text-xl text-cyan-200 max-w-3xl mx-auto">
              Comprehensive support services designed to help students achieve their academic and career goals
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {studentPrograms.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 }}
                className="bg-gradient-to-br from-cyan-800/50 to-blue-800/50 backdrop-blur-sm rounded-3xl p-8 border border-cyan-400/30"
              >
                <div className="text-center mb-6">
                  <div className="p-4 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-2xl w-fit mx-auto mb-4">
                    <div className="text-cyan-400">{program.icon}</div>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">{program.title}</h4>
                  <p className="text-cyan-200">{program.description}</p>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h5 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                      <Award className="w-5 h-5 text-yellow-400" />
                      Benefits
                    </h5>
                    <div className="space-y-2">
                      {program.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span className="text-cyan-200 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-400" />
                      Eligibility
                    </h5>
                    <div className="space-y-2">
                      {program.eligibility.map((criteria, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <ArrowRight className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                          <span className="text-cyan-200 text-sm">{criteria}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contribution Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-purple-800/50 to-pink-800/50 backdrop-blur-sm rounded-3xl p-8 mb-16 border border-purple-400/30"
        >
          <div className="text-center mb-8">
            <Heart className="w-16 h-16 mx-auto mb-6 text-pink-400" />
            <h3 className="text-3xl font-bold text-white mb-4">
              Support Student Dreams 💝
            </h3>
            <p className="text-xl text-purple-200 mb-8">
              Your contribution can change a student's life. Join our mission to make education accessible to all.
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-purple-200 font-medium mb-2">Contribution Amount ($)</label>
                <input
                  type="number"
                  value={contributionAmount}
                  onChange={(e) => setContributionAmount(e.target.value)}
                  className="w-full p-4 bg-purple-900/50 border border-purple-400/30 rounded-xl text-white placeholder-purple-300 focus:border-purple-400 focus:outline-none"
                  placeholder="Enter amount"
                  min="10"
                />
              </div>
              
              <div className="flex items-end">
                <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-4 rounded-xl font-bold hover:from-pink-600 hover:to-purple-600 transition-all duration-300">
                  Contribute Now 💖
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-purple-600/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-purple-300">$50K+</div>
                <div className="text-purple-200 text-sm">Total Raised</div>
              </div>
              <div className="bg-purple-600/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-purple-300">125</div>
                <div className="text-purple-200 text-sm">Students Helped</div>
              </div>
              <div className="bg-purple-600/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-purple-300">500+</div>
                <div className="text-purple-200 text-sm">Contributors</div>
              </div>
              <div className="bg-purple-600/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-purple-300">25</div>
                <div className="text-purple-200 text-sm">Countries</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="text-center bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm rounded-3xl p-12 border border-emerald-400/30"
        >
          <Globe className="w-20 h-20 mx-auto mb-6 text-emerald-400" />
          <h3 className="text-4xl font-bold text-white mb-4">
            Be Part of the Global Immigration Revolution 🌟
          </h3>
          <p className="text-xl text-emerald-200 mb-8 max-w-3xl mx-auto">
            Join thousands of partners, students, and contributors who are making immigration dreams come true worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-4 rounded-xl font-bold hover:from-emerald-600 hover:to-teal-600 transition-all duration-300">
              Become a Partner 🤝
            </button>
            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300">
              Apply for Support 🎓
            </button>
            <button className="border-2 border-emerald-400 text-emerald-400 px-8 py-4 rounded-xl font-bold hover:bg-emerald-400 hover:text-emerald-900 transition-all duration-300">
              Learn More 📚
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VanhsyaImmigrationStore;