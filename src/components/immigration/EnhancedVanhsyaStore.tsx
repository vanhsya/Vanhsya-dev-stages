'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { 
  Globe, 
  Users, 
  Award, 
  CheckCircle, 
  Star, 
  MapPin, 
  Briefcase, 
  GraduationCap,
  Heart,
  Shield,
  Zap,
  Crown
} from 'lucide-react';

interface Country {
  name: string;
  flag: string;
  image: string;
  description: string;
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
    name: 'Canada',
    flag: '🇨🇦',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56cd601?w=1200&h=600&fit=crop',
    description: 'Experience world-class education and multicultural society in the Great White North.',
    opportunities: ['Express Entry', 'Provincial Nominee Program', 'Study Permit', 'Work Permit'],
    benefits: ['Free Healthcare', 'Quality Education', 'Multicultural Society', 'Strong Economy']
  },
  {
    name: 'Australia',
    flag: '🇦🇺',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop',
    description: 'Discover endless opportunities in the land down under with stunning landscapes.',
    opportunities: ['Skilled Migration', 'Student Visa', 'Working Holiday', 'Business Visa'],
    benefits: ['High Quality of Life', 'Beautiful Weather', 'Strong Job Market', 'Excellent Education']
  },
  {
    name: 'United Kingdom',
    flag: '🇬🇧',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&h=600&fit=crop',
    description: 'Join the historic nation with rich culture and world-renowned universities.',
    opportunities: ['Skilled Worker Visa', 'Student Visa', 'Global Talent', 'Innovator Visa'],
    benefits: ['Rich History', 'World-Class Universities', 'Cultural Diversity', 'Gateway to Europe']
  },
  {
    name: 'New Zealand',
    flag: '🇳🇿',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=600&fit=crop',
    description: 'Experience the perfect work-life balance in this beautiful island nation.',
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
      'Recommendation letters',
      'Interview process completion'
    ]
  }
];

const EnhancedVanhsyaStore = () => {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedProgram, setSelectedProgram] = useState<StudentProgram | null>(null);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.1),transparent_50%)]" />
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full text-blue-300 text-sm font-medium mb-6">
            <Globe className="w-4 h-4" />
            <span>Global Immigration Store</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Your Gateway to
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Global Opportunities
            </span>
          </h2>
          
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Explore premium immigration services and exclusive programs designed 
            to accelerate your journey to your dream destination.
          </p>
        </motion.div>

        {/* Countries Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setSelectedCountry(country)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 backdrop-blur-xl hover:border-blue-400/50 transition-all duration-300 hover:scale-105">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={country.image}
                    alt={country.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 text-3xl">{country.flag}</div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-400" />
                    {country.name}
                  </h3>
                  <p className="text-slate-300 mb-4 line-clamp-2">{country.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {country.opportunities.slice(0, 2).map((opportunity, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full border border-blue-400/30">
                        {opportunity}
                      </span>
                    ))}
                  </div>
                  
                  <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2">
                    <Crown className="w-4 h-4" />
                    Explore {country.name}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Student Programs Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-400/30 rounded-full text-emerald-300 text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              <span>Student Support Programs</span>
            </div>
            
            <h3 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Empowering Students
              </span>
            </h3>
            
            <p className="text-lg text-cyan-200 max-w-2xl mx-auto">
              Exclusive programs designed to support students throughout their educational 
              and career journey with our global community network.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {studentPrograms.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProgram(program)}
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 backdrop-blur-xl hover:border-emerald-400/50 transition-all duration-300 hover:scale-105 p-8">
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
                        {program.benefits.slice(0, 3).map((benefit, idx) => (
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
                        {program.eligibility.slice(0, 3).map((criteria, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <Star className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                            <span className="text-blue-200 text-sm">{criteria}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <button className="w-full mt-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-600 text-white font-bold rounded-xl hover:from-emerald-600 hover:to-cyan-700 transition-all duration-300 flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4" />
                    Apply Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900/50 to-purple-900/50 border border-blue-400/30 backdrop-blur-xl p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-full text-purple-300 text-sm font-medium mb-6">
                <Shield className="w-4 h-4" />
                <span>Ready to Start Your Journey?</span>
              </div>
              
              <h3 className="text-3xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                  Join 50,000+ Success Stories
                </span>
              </h3>
              
              <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-8">
                Take the first step towards your global future with our AI-powered 
                immigration platform and expert guidance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2">
                  <Globe className="w-5 h-5" />
                  Start Free Assessment
                </button>
                <button className="border-2 border-emerald-400 text-emerald-400 px-8 py-4 rounded-xl font-bold hover:bg-emerald-400 hover:text-emerald-900 transition-all duration-300">
                  Learn More 📚
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EnhancedVanhsyaStore;