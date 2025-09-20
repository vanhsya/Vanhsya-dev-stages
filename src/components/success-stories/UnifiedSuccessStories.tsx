'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  StarIcon,
  PlayIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MapPinIcon,
  CalendarIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  HeartIcon,
  TrophyIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  GlobeAltIcon,
  UserGroupIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';

interface SuccessStory {
  id: string;
  name: string;
  country: string;
  flag: string;
  destination: string;
  destinationFlag: string;
  profession: string;
  visaType: string;
  timeline: string;
  rating: number;
  testimonial: string;
  image: string;
  videoUrl?: string;
  achievements: string[];
  category: 'work' | 'study' | 'family' | 'business' | 'permanent';
  featured: boolean;
  processingTime: string;
  successDate: string;
}

const successStories: SuccessStory[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    country: 'India',
    flag: '🇮🇳',
    destination: 'Canada',
    destinationFlag: '🇨🇦',
    profession: 'Software Engineer',
    visaType: 'Express Entry - Federal Skilled Worker',
    timeline: '8 months',
    rating: 5,
    testimonial: 'VANHSYA made my Canadian dream come true! Their AI-powered eligibility assessment was spot-on, and the document preparation was flawless. The team guided me through every step of the Express Entry process.',
    image: '/images/success-stories/priya-sharma.jpg',
    videoUrl: '/videos/testimonials/priya-sharma.mp4',
    achievements: [
      'CRS Score: 485',
      'Provincial Nomination: Ontario',
      'Job Offer: $95,000 CAD',
      'Permanent Residence Approved'
    ],
    category: 'work',
    featured: true,
    processingTime: '6 months',
    successDate: '2024-01-15'
  },
  {
    id: '2',
    name: 'Ahmed Al-Rashid',
    country: 'UAE',
    flag: '🇦🇪',
    destination: 'Australia',
    destinationFlag: '🇦🇺',
    profession: 'Civil Engineer',
    visaType: 'Skilled Independent Visa (189)',
    timeline: '10 months',
    rating: 5,
    testimonial: 'The expertise at VANHSYA is unmatched. They helped me navigate the complex Australian points system and secured my visa with a perfect score. Now I\'m living my dream in Melbourne!',
    image: '/images/success-stories/ahmed-al-rashid.jpg',
    achievements: [
      'Points Score: 95',
      'Skills Assessment: Engineers Australia',
      'IELTS: 8.5 Overall',
      'Visa Grant: 189 Subclass'
    ],
    category: 'work',
    featured: true,
    processingTime: '8 months',
    successDate: '2023-12-20'
  },
  {
    id: '3',
    name: 'Maria Rodriguez',
    country: 'Philippines',
    flag: '🇵🇭',
    destination: 'United Kingdom',
    destinationFlag: '🇬🇧',
    profession: 'Registered Nurse',
    visaType: 'Health and Care Worker Visa',
    timeline: '4 months',
    rating: 5,
    testimonial: 'VANHSYA\'s healthcare visa specialists understood my profession perfectly. They fast-tracked my application and I\'m now working in London\'s top hospital. Incredible service!',
    image: '/images/success-stories/maria-rodriguez.jpg',
    achievements: [
      'NMC Registration Completed',
      'Job Offer: NHS Trust',
      'Salary: £35,000 annually',
      'Family Visa Approved'
    ],
    category: 'work',
    featured: false,
    processingTime: '3 months',
    successDate: '2024-02-10'
  },
  {
    id: '4',
    name: 'David Chen',
    country: 'China',
    flag: '🇨🇳',
    destination: 'United States',
    destinationFlag: '🇺🇸',
    profession: 'Data Scientist',
    visaType: 'H-1B Specialty Occupation',
    timeline: '6 months',
    rating: 5,
    testimonial: 'The H-1B lottery seemed impossible until VANHSYA stepped in. Their strategic approach and premium filing service got me selected. Now I\'m at Google in Silicon Valley!',
    image: '/images/success-stories/david-chen.jpg',
    achievements: [
      'H-1B Lottery Selected',
      'Premium Processing',
      'Job: Senior Data Scientist',
      'Salary: $180,000 USD'
    ],
    category: 'work',
    featured: true,
    processingTime: '4 months',
    successDate: '2023-10-05'
  },
  {
    id: '5',
    name: 'Sarah Johnson',
    country: 'South Africa',
    flag: '🇿🇦',
    destination: 'New Zealand',
    destinationFlag: '🇳🇿',
    profession: 'Marketing Manager',
    visaType: 'Skilled Migrant Category',
    timeline: '12 months',
    rating: 5,
    testimonial: 'VANHSYA\'s comprehensive approach covered everything from skills assessment to job search support. Their New Zealand specialists made the entire process seamless. Highly recommended!',
    image: '/images/success-stories/sarah-johnson.jpg',
    achievements: [
      'Points: 180',
      'Job Offer Secured',
      'Residence Visa Approved',
      'Family Included'
    ],
    category: 'permanent',
    featured: false,
    processingTime: '10 months',
    successDate: '2023-11-30'
  },
  {
    id: '6',
    name: 'Raj Patel',
    country: 'India',
    flag: '🇮🇳',
    destination: 'Germany',
    destinationFlag: '🇩🇪',
    profession: 'Mechanical Engineer',
    visaType: 'EU Blue Card',
    timeline: '5 months',
    rating: 5,
    testimonial: 'The EU Blue Card process was complex, but VANHSYA simplified everything. Their German immigration experts handled all documentation perfectly. I\'m now working in Munich!',
    image: '/images/success-stories/raj-patel.jpg',
    achievements: [
      'EU Blue Card Approved',
      'German Language: B2 Level',
      'Job Offer: BMW Group',
      'Salary: €75,000 annually'
    ],
    category: 'work',
    featured: false,
    processingTime: '4 months',
    successDate: '2024-01-25'
  }
];

const statistics = [
  { label: 'Success Rate', value: '99.2%', icon: TrophyIcon },
  { label: 'Visas Approved', value: '50,000+', icon: CheckCircleIcon },
  { label: 'Countries Served', value: '195+', icon: GlobeAltIcon },
  { label: 'Happy Families', value: '25,000+', icon: HeartIcon },
  { label: 'Average Processing', value: '6 months', icon: CalendarIcon },
  { label: 'Expert Consultants', value: '500+', icon: UserGroupIcon }
];

interface UnifiedSuccessStoriesProps {
  variant?: 'full' | 'compact' | 'featured';
  showStats?: boolean;
  showVideo?: boolean;
  maxStories?: number;
  category?: 'all' | 'work' | 'study' | 'family' | 'business' | 'permanent';
  className?: string;
}

const UnifiedSuccessStories: React.FC<UnifiedSuccessStoriesProps> = ({
  variant = 'full',
  showStats = true,
  showVideo = true,
  maxStories = 6,
  category = 'all',
  className = ''
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(category);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const filteredStories = successStories.filter(story => 
    selectedCategory === 'all' || story.category === selectedCategory
  ).slice(0, maxStories);

  const featuredStories = successStories.filter(story => story.featured);

  useEffect(() => {
    if (variant === 'compact') {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % filteredStories.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [filteredStories.length, variant]);

  const nextStory = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredStories.length);
  };

  const prevStory = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredStories.length) % filteredStories.length);
  };

  const renderRating = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <StarSolidIcon
            key={i}
            className={`w-4 h-4 ${
              i < rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const renderStoryCard = (story: SuccessStory, index: number) => (
    <motion.div
      key={story.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      {/* Story Header */}
      <div className="relative p-6 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Image
                src={story.image}
                alt={story.name}
                width={60}
                height={60}
                className="w-15 h-15 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">{story.name}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>{story.flag} {story.country}</span>
                <ArrowRightIcon className="w-3 h-3" />
                <span>{story.destinationFlag} {story.destination}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                {renderRating(story.rating)}
                <span className="text-sm text-gray-500">({story.rating}.0)</span>
              </div>
            </div>
          </div>
          {story.featured && (
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
              Featured
            </div>
          )}
        </div>
      </div>

      {/* Story Content */}
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <BriefcaseIcon className="w-4 h-4 text-purple-600" />
            <span className="text-gray-600">{story.profession}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <CalendarIcon className="w-4 h-4 text-blue-600" />
            <span className="text-gray-600">{story.timeline}</span>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <div className="text-sm font-medium text-purple-600 mb-1">Visa Type</div>
          <div className="text-sm text-gray-700">{story.visaType}</div>
        </div>

        <blockquote className="text-gray-700 italic mb-4 line-clamp-3">
          "{story.testimonial}"
        </blockquote>

        {/* Achievements */}
        <div className="space-y-2 mb-4">
          <div className="text-sm font-semibold text-gray-900">Key Achievements:</div>
          {story.achievements.slice(0, 2).map((achievement, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0" />
              <span className="text-gray-600">{achievement}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          {showVideo && story.videoUrl && (
            <button
              onClick={() => setPlayingVideo(story.id)}
              className="flex items-center gap-2 text-purple-600 hover:text-purple-700 transition-colors"
            >
              <PlayIcon className="w-4 h-4" />
              <span className="text-sm font-medium">Watch Video</span>
            </button>
          )}
          <Link
            href={`/success-stories/${story.id}`}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <span className="text-sm font-medium">Read Full Story</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );

  if (variant === 'compact') {
    return (
      <div className={`bg-gradient-to-r from-purple-50 to-blue-50 py-16 ${className}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Success Stories That Inspire
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              Real people, real dreams achieved. See how VANHSYA has transformed lives across the globe.
            </motion.p>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="max-w-4xl mx-auto"
              >
                {renderStoryCard(filteredStories[currentIndex], 0)}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <button
              onClick={prevStory}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-200"
              aria-label="Previous story"
            >
              <ChevronLeftIcon className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={nextStory}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-200"
              aria-label="Next story"
            >
              <ChevronRightIcon className="w-5 h-5 text-gray-600" />
            </button>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {filteredStories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentIndex ? 'bg-purple-600' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to story ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`py-16 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-full text-purple-700 font-semibold mb-4"
          >
            <SparklesIcon className="w-5 h-5" />
            Success Stories
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Dreams Realized, Lives Transformed
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Join thousands of successful immigrants who trusted VANHSYA to make their global migration dreams come true. 
            Every story is a testament to our commitment to excellence.
          </motion.p>
        </div>

        {/* Statistics */}
        {showStats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12"
          >
            {statistics.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-r from-purple-100 to-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-8 h-8 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Category Filter */}
        {variant === 'full' && (
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              { key: 'all', label: 'All Stories', icon: GlobeAltIcon },
              { key: 'work', label: 'Work Visa', icon: BriefcaseIcon },
              { key: 'study', label: 'Study Visa', icon: AcademicCapIcon },
              { key: 'family', label: 'Family Visa', icon: HeartIcon },
              { key: 'permanent', label: 'Permanent Residence', icon: TrophyIcon }
            ].map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                  selectedCategory === cat.key
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-600 border border-gray-200'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredStories.map((story, index) => renderStoryCard(story, index))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 text-white"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
            Join thousands of successful immigrants who chose VANHSYA. 
            Let our AI-powered platform and expert consultants guide you to your dream destination.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/consultation"
              className="bg-white text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              <SparklesIcon className="w-5 h-5" />
              Start Your Journey
            </Link>
            <Link
              href="/success-stories"
              className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-purple-600 transition-colors inline-flex items-center justify-center gap-2"
            >
              <ArrowRightIcon className="w-5 h-5" />
              View All Stories
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default UnifiedSuccessStories;