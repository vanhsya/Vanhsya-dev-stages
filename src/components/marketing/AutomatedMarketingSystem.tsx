'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube, 
  Linkedin, 
  Gift,
  Users, 
  TrendingUp,
  Target, 
  Zap, 
  Award, 
  Share2,
  Heart,
  Star,
  Sparkles,
  Crown,
  Trophy,
  Rocket
} from 'lucide-react';

interface SocialPlatform {
  name: string;
  icon: React.ReactNode;
  color: string;
  followers: string;
  engagement: string;
  campaigns: number;
}

interface GiveawayPrize {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

interface MarketingCampaign {
  title: string;
  platform: string;
  status: 'active' | 'scheduled' | 'completed';
  reach: string;
  engagement: string;
  conversions: string;
}

const socialPlatforms: SocialPlatform[] = [
  {
    name: 'Instagram',
    icon: <Instagram className="w-8 h-8" />,
    color: 'from-pink-500 to-purple-500',
    followers: '125K+',
    engagement: '8.5%',
    campaigns: 24
  },
  {
    name: 'Facebook',
    icon: <Facebook className="w-8 h-8" />,
    color: 'from-blue-500 to-blue-600',
    followers: '89K+',
    engagement: '6.2%',
    campaigns: 18
  },
  {
    name: 'Twitter',
    icon: <Twitter className="w-8 h-8" />,
    color: 'from-sky-400 to-blue-500',
    followers: '67K+',
    engagement: '4.8%',
    campaigns: 15
  },
  {
    name: 'YouTube',
    icon: <Youtube className="w-8 h-8" />,
    color: 'from-red-500 to-red-600',
    followers: '45K+',
    engagement: '12.3%',
    campaigns: 12
  },
  {
    name: 'LinkedIn',
    icon: <Linkedin className="w-8 h-8" />,
    color: 'from-blue-600 to-blue-700',
    followers: '32K+',
    engagement: '5.7%',
    campaigns: 9
  }
];

const giveawayPrizes: GiveawayPrize[] = [
  {
    title: 'Free Visa Consultation',
    value: '$500',
    description: 'Complete immigration consultation with our expert advisors',
    icon: <Award className="w-12 h-12" />,
    color: 'from-emerald-400 to-teal-500'
  },
  {
    title: 'Premium Service Package',
    value: '$2,000',
    description: 'Full immigration service package including document preparation',
    icon: <Crown className="w-12 h-12" />,
    color: 'from-yellow-400 to-orange-500'
  },
  {
    title: 'Student Scholarship',
    value: '$5,000',
    description: 'Educational scholarship for deserving international students',
    icon: <Trophy className="w-12 h-12" />,
    color: 'from-purple-400 to-pink-500'
  },
  {
    title: 'Currency Exchange Credits',
    value: '$1,000',
    description: 'Free currency exchange credits for international transfers',
    icon: <Star className="w-12 h-12" />,
    color: 'from-blue-400 to-cyan-500'
  }
];

const marketingCampaigns: MarketingCampaign[] = [
  {
    title: 'Visa Success Stories',
    platform: 'Instagram',
    status: 'active',
    reach: '2.5M',
    engagement: '8.2%',
    conversions: '1,250'
  },
  {
    title: 'Immigration Tips Series',
    platform: 'YouTube',
    status: 'active',
    reach: '1.8M',
    engagement: '12.5%',
    conversions: '890'
  },
  {
    title: 'Student Support Program',
    platform: 'Facebook',
    status: 'scheduled',
    reach: '1.2M',
    engagement: '6.8%',
    conversions: '650'
  },
  {
    title: 'Currency Exchange Promo',
    platform: 'Twitter',
    status: 'active',
    reach: '950K',
    engagement: '4.9%',
    conversions: '420'
  },
  {
    title: 'Professional Network',
    platform: 'LinkedIn',
    status: 'completed',
    reach: '750K',
    engagement: '5.8%',
    conversions: '380'
  }
];

const AutomatedMarketingSystem: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatform>(socialPlatforms[0]);
  const [giveawayEntries, setGiveawayEntries] = useState(12847);
  const campaignMetrics = {
    totalReach: '8.2M',
    totalEngagement: '7.6%',
    totalConversions: '3,590',
    activeCampaigns: 15
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setGiveawayEntries(prev => prev + Math.floor(Math.random() * 5) + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-400 to-red-500 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-3xl animate-pulse" />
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
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-indigo-400/30">
            <Rocket className="w-5 h-5 text-indigo-400" />
            <span className="text-indigo-200 font-semibold">🚀 Automated Marketing Engine</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Vanhsya Marketing Hub
            </span>
          </h2>
          <p className="text-xl text-indigo-200 max-w-4xl mx-auto">
            Automated social media campaigns, engaging giveaways, and data-driven marketing strategies 
            to attract customers across Instagram, Facebook, and all major platforms 📱✨
          </p>
        </motion.div>

        {/* Campaign Metrics Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {[
            { label: 'Total Reach', value: campaignMetrics.totalReach, icon: <Users className="w-6 h-6" />, color: 'from-blue-500 to-cyan-500' },
            { label: 'Avg Engagement', value: campaignMetrics.totalEngagement, icon: <Heart className="w-6 h-6" />, color: 'from-pink-500 to-red-500' },
            { label: 'Conversions', value: campaignMetrics.totalConversions, icon: <Target className="w-6 h-6" />, color: 'from-green-500 to-emerald-500' },
            { label: 'Active Campaigns', value: campaignMetrics.activeCampaigns.toString(), icon: <Zap className="w-6 h-6" />, color: 'from-yellow-500 to-orange-500' }
          ].map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`bg-gradient-to-br ${metric.color} p-6 rounded-2xl text-white`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="text-white/80">{metric.icon}</div>
                <TrendingUp className="w-5 h-5 text-white/60" />
              </div>
              <div className="text-3xl font-bold mb-1">{metric.value}</div>
              <div className="text-white/80 text-sm">{metric.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Social Media Platforms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-purple-400/30">
              <Share2 className="w-5 h-5 text-purple-400" />
              <span className="text-purple-200 font-semibold">📱 Multi-Platform Presence</span>
            </div>
            <h3 className="text-4xl font-bold text-white mb-4">
              Social Media Marketing Automation 🌐
            </h3>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">
              Engaging content across all major social platforms with automated posting, 
              audience targeting, and performance optimization
            </p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-6 mb-8">
            {socialPlatforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onClick={() => setSelectedPlatform(platform)}
                className={`cursor-pointer transition-all duration-300 ${
                  selectedPlatform.name === platform.name
                    ? `bg-gradient-to-br ${platform.color} border-white/30`
                    : 'bg-gradient-to-br from-gray-800/50 to-gray-700/50 border-gray-600/30 hover:border-gray-500/50'
                } backdrop-blur-sm rounded-2xl p-6 border-2 text-center`}
              >
                <div className="text-white mb-4">{platform.icon}</div>
                <h4 className="text-lg font-bold text-white mb-2">{platform.name}</h4>
                <div className="text-sm text-white/80 mb-1">{platform.followers} followers</div>
                <div className="text-sm text-white/60">{platform.engagement} engagement</div>
              </motion.div>
            ))}
          </div>
          
          {/* Selected Platform Details */}
          <motion.div
            key={selectedPlatform.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`bg-gradient-to-r ${selectedPlatform.color} backdrop-blur-sm rounded-3xl p-8 border border-white/20`}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="text-white">{selectedPlatform.icon}</div>
              <div>
                <h4 className="text-3xl font-bold text-white">{selectedPlatform.name} Marketing</h4>
                <p className="text-white/80">Automated campaigns and engagement strategies</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <Users className="w-8 h-8 text-white mb-4" />
                <h5 className="text-xl font-bold text-white mb-2">Audience Growth</h5>
                <div className="text-3xl font-bold text-white mb-2">{selectedPlatform.followers}</div>
                <div className="text-white/80">+15% monthly growth</div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <Heart className="w-8 h-8 text-white mb-4" />
                <h5 className="text-xl font-bold text-white mb-2">Engagement Rate</h5>
                <div className="text-3xl font-bold text-white mb-2">{selectedPlatform.engagement}</div>
                <div className="text-white/80">Above industry average</div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <Zap className="w-8 h-8 text-white mb-4" />
                <h5 className="text-xl font-bold text-white mb-2">Active Campaigns</h5>
                <div className="text-3xl font-bold text-white mb-2">{selectedPlatform.campaigns}</div>
                <div className="text-white/80">Automated & optimized</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Giveaway Campaigns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-yellow-400/30">
              <Gift className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-200 font-semibold">🎁 Exciting Giveaways</span>
            </div>
            <h3 className="text-4xl font-bold text-white mb-4">
              Vanhsya Mega Giveaway Campaign 🏆
            </h3>
            <p className="text-xl text-yellow-200 max-w-3xl mx-auto">
              Participate in our exciting giveaways and win amazing prizes including free consultations, 
              premium services, and exclusive benefits!
            </p>
          </div>
          
          {/* Live Giveaway Counter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-yellow-600/30 to-orange-600/30 backdrop-blur-sm rounded-3xl p-8 mb-12 border border-yellow-400/30 text-center"
          >
            <Sparkles className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
            <h4 className="text-3xl font-bold text-white mb-4">🔥 Live Giveaway Entries</h4>
            <motion.div
              key={giveawayEntries}
              initial={{ scale: 1.2, color: '#fbbf24' }}
              animate={{ scale: 1, color: '#ffffff' }}
              transition={{ duration: 0.3 }}
              className="text-6xl font-bold text-yellow-400 mb-4"
            >
              {giveawayEntries.toLocaleString()}
            </motion.div>
            <p className="text-yellow-200 text-lg">People have entered our current giveaway! 🎉</p>
            <div className="mt-6">
              <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 text-lg">
                Enter Giveaway Now! 🚀
              </button>
            </div>
          </motion.div>
          
          {/* Prize Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {giveawayPrizes.map((prize, index) => (
              <motion.div
                key={prize.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`bg-gradient-to-br ${prize.color} backdrop-blur-sm rounded-3xl p-8 border border-white/20 text-center text-white`}
              >
                <div className="mb-6">{prize.icon}</div>
                <h4 className="text-2xl font-bold mb-3">{prize.title}</h4>
                <div className="text-3xl font-bold mb-4">{prize.value}</div>
                <p className="text-white/90 text-sm">{prize.description}</p>
                <button className="mt-6 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-bold hover:bg-white/30 transition-all duration-300">
                  Learn More
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Campaign Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-indigo-800/50 to-purple-800/50 backdrop-blur-sm rounded-3xl p-8 mb-16 border border-indigo-400/30"
        >
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-8 h-8 text-indigo-400" />
            <h3 className="text-3xl font-bold text-white">Campaign Performance Analytics 📊</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-indigo-400/30">
                  <th className="text-left py-4 px-6 text-indigo-200 font-semibold">Campaign</th>
                  <th className="text-left py-4 px-6 text-indigo-200 font-semibold">Platform</th>
                  <th className="text-left py-4 px-6 text-indigo-200 font-semibold">Status</th>
                  <th className="text-right py-4 px-6 text-indigo-200 font-semibold">Reach</th>
                  <th className="text-right py-4 px-6 text-indigo-200 font-semibold">Engagement</th>
                  <th className="text-right py-4 px-6 text-indigo-200 font-semibold">Conversions</th>
                </tr>
              </thead>
              <tbody>
                {marketingCampaigns.map((campaign, index) => (
                  <motion.tr
                    key={campaign.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="border-b border-indigo-400/10 hover:bg-indigo-500/10 transition-colors duration-300"
                  >
                    <td className="py-4 px-6">
                      <div className="text-white font-bold">{campaign.title}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-indigo-300">{campaign.platform}</div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        campaign.status === 'active' ? 'bg-green-500/20 text-green-400' :
                        campaign.status === 'scheduled' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="text-white font-bold">{campaign.reach}</div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="text-white font-bold">{campaign.engagement}</div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="text-white font-bold">{campaign.conversions}</div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="text-center bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-3xl p-12 border border-purple-400/30"
        >
          <Rocket className="w-20 h-20 mx-auto mb-6 text-purple-400" />
          <h3 className="text-4xl font-bold text-white mb-4">
            Join the Vanhsya Community Today! 🌟
          </h3>
          <p className="text-xl text-purple-200 mb-8 max-w-3xl mx-auto">
            Follow us on all social media platforms, participate in our giveaways, 
            and be part of the fastest-growing immigration and financial services community!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all duration-300">
              Follow All Platforms 📱
            </button>
            <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:from-yellow-600 hover:to-orange-600 transition-all duration-300">
              Enter Giveaway 🎁
            </button>
            <button className="border-2 border-purple-400 text-purple-400 px-8 py-4 rounded-xl font-bold hover:bg-purple-400 hover:text-purple-900 transition-all duration-300">
              Learn More 📚
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AutomatedMarketingSystem;