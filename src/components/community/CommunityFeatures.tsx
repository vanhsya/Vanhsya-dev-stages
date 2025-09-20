'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Vote, 
  Play, 
  Star, 
  Calendar, 
  Users, 
  MessageSquare, 
  TrendingUp,
  Shield,
  BookOpen,
  Newspaper,
  Clock,
  Eye,
  ThumbsUp,
  Share2,
  Bell
} from 'lucide-react';

interface CommunityPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  views: number;
  likes: number;
  comments: number;
}

interface LiveStream {
  id: string;
  title: string;
  host: string;
  scheduledTime: string;
  viewers: number;
  category: 'scam-exposure' | 'education' | 'celebrity';
  isLive: boolean;
}

interface VotingProposal {
  id: string;
  title: string;
  description: string;
  votes: { yes: number; no: number };
  endDate: string;
  category: string;
}

const communityPosts: CommunityPost[] = [
  {
    id: '1',
    title: 'New Immigration Policy Changes for 2024',
    excerpt: 'Comprehensive overview of the latest policy updates affecting visa applications...',
    author: 'Immigration Expert Team',
    date: '2024-01-15',
    category: 'Policy Updates',
    views: 12847,
    likes: 342,
    comments: 89
  },
  {
    id: '2',
    title: 'Success Story: From Student Visa to Permanent Residency',
    excerpt: 'Maria shares her inspiring journey from international student to PR holder...',
    author: 'Maria Rodriguez',
    date: '2024-01-14',
    category: 'Success Stories',
    views: 8934,
    likes: 567,
    comments: 123
  },
  {
    id: '3',
    title: 'Warning: New Immigration Scam Targeting Students',
    excerpt: 'Alert about fraudulent agencies promising guaranteed visa approvals...',
    author: 'Security Team',
    date: '2024-01-13',
    category: 'Scam Alert',
    views: 15623,
    likes: 234,
    comments: 67
  }
];

const liveStreams: LiveStream[] = [
  {
    id: '1',
    title: 'Weekly Scam Exposure: Fake Immigration Lawyers',
    host: 'Legal Expert Panel',
    scheduledTime: '2024-01-20 15:00',
    viewers: 2847,
    category: 'scam-exposure',
    isLive: true
  },
  {
    id: '2',
    title: 'Celebrity Immigration Stories with John Smith',
    host: 'John Smith (Actor)',
    scheduledTime: '2024-01-21 18:00',
    viewers: 0,
    category: 'celebrity',
    isLive: false
  },
  {
    id: '3',
    title: 'Immigration 101: Understanding Visa Categories',
    host: 'Dr. Sarah Johnson',
    scheduledTime: '2024-01-22 14:00',
    viewers: 0,
    category: 'education',
    isLive: false
  }
];

const votingProposals: VotingProposal[] = [
  {
    id: '1',
    title: 'Add AI-Powered Document Scanner Feature',
    description: 'Should we implement an AI system that can automatically scan and validate immigration documents?',
    votes: { yes: 1247, no: 234 },
    endDate: '2024-01-25',
    category: 'Feature Request'
  },
  {
    id: '2',
    title: 'Expand Service Coverage to South America',
    description: 'Community vote on expanding our immigration services to include South American countries.',
    votes: { yes: 892, no: 156 },
    endDate: '2024-01-28',
    category: 'Service Expansion'
  }
];

export default function CommunityFeatures() {
  const [activeTab, setActiveTab] = useState<'news' | 'livestreams' | 'voting' | 'roadmap' | 'partnerships'>('news');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const tabs = [
    { id: 'news', label: 'News & Updates', icon: <Newspaper className="w-5 h-5" /> },
    { id: 'livestreams', label: 'Live Streams', icon: <Play className="w-5 h-5" /> },
    { id: 'voting', label: 'Community Voting', icon: <Vote className="w-5 h-5" /> },
    { id: 'roadmap', label: 'Development Roadmap', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'partnerships', label: 'Partnerships', icon: <Users className="w-5 h-5" /> }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-6 py-3 rounded-full text-sm font-medium mb-6">
            <Users className="w-5 h-5" />
            Community Hub
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Join Our Global
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {' '}Community
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with fellow immigrants, stay informed about industry changes, and help shape the future of immigration services
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Content Sections */}
        <div className="min-h-[600px]">
          {/* News & Updates */}
          {activeTab === 'news' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {communityPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                    <div className="flex items-center gap-4 mb-4 lg:mb-0">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        post.category === 'Scam Alert' ? 'bg-red-100 text-red-800' :
                        post.category === 'Success Stories' ? 'bg-green-100 text-green-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {post.category}
                      </span>
                      <span className="text-sm text-gray-500">By {post.author}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {post.views.toLocaleString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="w-4 h-4" />
                        {post.likes}
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        {post.comments}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 cursor-pointer">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                    <div className="flex items-center gap-2">
                      <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                        Read More
                      </button>
                      <button 
                        className="p-2 text-gray-400 hover:text-gray-600"
                        title="Share post"
                        aria-label="Share this post"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}

          {/* Live Streams */}
          {activeTab === 'livestreams' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {liveStreams.map((stream, index) => (
                <motion.div
                  key={stream.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      stream.category === 'scam-exposure' ? 'bg-red-100 text-red-800' :
                      stream.category === 'celebrity' ? 'bg-purple-100 text-purple-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {stream.category.replace('-', ' ').toUpperCase()}
                    </span>
                    {stream.isLive && (
                      <div className="flex items-center gap-2 text-red-600">
                        <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                        <span className="text-sm font-medium">LIVE</span>
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{stream.title}</h3>
                  <p className="text-gray-600 mb-4">Hosted by {stream.host}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {new Date(stream.scheduledTime).toLocaleString()}
                    </div>
                    {stream.isLive && (
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Eye className="w-4 h-4" />
                        {stream.viewers.toLocaleString()} watching
                      </div>
                    )}
                  </div>
                  
                  <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    stream.isLive
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}>
                    {stream.isLive ? 'Watch Live' : 'Set Reminder'}
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Community Voting */}
          {activeTab === 'voting' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {votingProposals.map((proposal, index) => (
                <motion.div
                  key={proposal.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      {proposal.category}
                    </span>
                    <span className="text-sm text-gray-500">
                      Ends: {new Date(proposal.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{proposal.title}</h3>
                  <p className="text-gray-600 mb-6">{proposal.description}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-green-600 font-medium">Yes ({proposal.votes.yes})</span>
                      <span className="text-red-600 font-medium">No ({proposal.votes.no})</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-green-500 h-3 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${(proposal.votes.yes / (proposal.votes.yes + proposal.votes.no)) * 100}%` 
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors duration-300">
                      Vote Yes
                    </button>
                    <button className="flex-1 bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-300">
                      Vote No
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Development Roadmap */}
          {activeTab === 'roadmap' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="text-center mb-8">
                <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Development Roadmap 2024</h3>
                <p className="text-gray-600">Our planned features and improvements for the coming year</p>
              </div>
              
              <div className="space-y-6">
                {[
                  { quarter: 'Q1 2024', title: 'AI-Powered Document Analysis', status: 'in-progress' },
                  { quarter: 'Q2 2024', title: 'Blockchain Verification System', status: 'planned' },
                  { quarter: 'Q3 2024', title: 'Mobile App Launch', status: 'planned' },
                  { quarter: 'Q4 2024', title: 'Global Expansion', status: 'planned' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className={`w-4 h-4 rounded-full ${
                      item.status === 'in-progress' ? 'bg-yellow-500' : 'bg-gray-300'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-gray-900">{item.title}</span>
                        <span className="text-sm text-gray-500">{item.quarter}</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.status === 'in-progress' 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {item.status.replace('-', ' ')}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}