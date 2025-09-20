'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, Clock, User, Eye, Heart, 
  ArrowRight, Calendar, TrendingUp, Star,
  BookOpen, Globe, FileText, Lightbulb, ChevronDown,
  Sparkles, Zap, Award, Users
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/components/Footer';
import { 
  blogCategories as migrationBlogCategories, 
  blogPosts as comprehensiveBlogPosts, 
  getFeaturedPosts
} from '@/lib/data/blogContent';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('recent'); // recent, popular, featured
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const featuredPosts = getFeaturedPosts();

  const filteredPosts = useMemo(() => {
    let posts = comprehensiveBlogPosts;

    // Filter by category
    if (selectedCategory !== 'all') {
      posts = posts.filter(post => post.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      posts = posts.filter(post => 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort posts
    switch (sortBy) {
      case 'popular':
        return posts.sort((a, b) => (b.views || 0) - (a.views || 0));
      case 'featured':
        return posts.sort((a, b) => Number(b.featured) - Number(a.featured));
      default:
        return posts.sort((a, b) => new Date(b.publishDate || b.publishedAt).getTime() - new Date(a.publishDate || a.publishedAt).getTime());
    }
  }, [selectedCategory, searchTerm, sortBy]);

  const getCategoryIcon = (categoryId: string) => {
    switch (categoryId) {
      case 'country-guides': return <Globe className="w-5 h-5" />;
      case 'visa-processes': return <FileText className="w-5 h-5" />;
      case 'success-stories': return <Star className="w-5 h-5" />;
      case 'policy-updates': return <TrendingUp className="w-5 h-5" />;
      case 'tips-advice': return <Lightbulb className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const sortOptions = [
    { value: 'recent', label: 'Most Recent', icon: Clock },
    { value: 'popular', label: 'Most Popular', icon: TrendingUp },
    { value: 'featured', label: 'Featured', icon: Star }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 relative overflow-hidden">
      
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-600/20 to-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-pink-600/20 to-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-gradient-to-br from-cyan-600/15 to-blue-600/10 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      {/* Enhanced Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Hero Header */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 text-purple-300 text-sm font-medium rounded-full border border-purple-400/30 backdrop-blur-md">
                <Sparkles className="w-4 h-4 animate-pulse" />
                📚 Migration Knowledge Hub
                <Zap className="w-4 h-4 animate-bounce" />
              </div>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight"
            >
              Migration
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
                Blog & Guides
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed"
            >
              Comprehensive guides, expert insights, and success stories to help you navigate your migration journey with confidence and clarity.
            </motion.p>

            {/* Enhanced Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap justify-center gap-8 mb-16"
            >
              {[
                { icon: BookOpen, label: "Articles", value: "500+" },
                { icon: Users, label: "Success Stories", value: "1,200+" },
                { icon: Globe, label: "Countries", value: "50+" },
                { icon: Award, label: "Expert Authors", value: "25+" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                  className="flex flex-col items-center gap-2 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <stat.icon className="w-8 h-8 text-purple-400" />
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                  <span className="text-gray-400 text-sm">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Enhanced Search and Filter Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="max-w-5xl mx-auto"
            >
              <div className="flex flex-col lg:flex-row gap-6 mb-8">
                {/* Enhanced Search Bar */}
                <div className="relative flex-1">
                  <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 z-10" size={24} />
                  <input
                    type="text"
                    placeholder="Search articles, guides, success stories, and expert tips..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-16 pr-6 py-5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-md text-lg transition-all duration-300 hover:bg-white/15"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600/10 to-blue-600/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>

                {/* Enhanced Sort Dropdown */}
                <div className="relative">
                  <motion.button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center justify-between w-full lg:w-64 bg-white/10 border border-white/20 text-white px-6 py-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-md hover:bg-white/15 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-3">
                      {(() => {
                        const selectedOption = sortOptions.find(opt => opt.value === sortBy);
                        const IconComponent = selectedOption?.icon;
                        return IconComponent ? <IconComponent className="w-5 h-5" /> : null;
                      })()}
                      <span className="font-medium">
                        {sortOptions.find(opt => opt.value === sortBy)?.label}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </motion.button>

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-0 right-0 mt-2 bg-slate-800/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden z-50"
                      >
                        {sortOptions.map((option, index) => (
                          <motion.button
                            key={option.value}
                            onClick={() => {
                              setSortBy(option.value);
                              setIsDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-6 py-4 text-left hover:bg-white/10 transition-colors ${
                              sortBy === option.value ? 'bg-purple-600/20 text-purple-300' : 'text-gray-300'
                            }`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ x: 4 }}
                          >
                             <option.icon className="w-5 h-5" />
                            <span className="font-medium">{option.label}</span>
                            {sortBy === option.value && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="ml-auto w-2 h-2 bg-purple-400 rounded-full"
                              />
                            )}
                          </motion.button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="relative px-6">
        <div className="max-w-7xl mx-auto">
          {featuredPosts.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-16"
            >
              <div className="flex items-center gap-3 mb-8">
                <Star className="w-6 h-6 text-yellow-400" />
                <h2 className="text-3xl font-bold text-white">Featured Articles</h2>
                <div className="flex-1 h-px bg-gradient-to-r from-yellow-400/50 to-transparent"></div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredPosts.slice(0, 2).map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 rounded-3xl overflow-hidden group hover:scale-[1.02] transition-all duration-300"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <Image 
                        src={post.image} 
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium rounded-full">
                          Featured
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-4 text-white/80 text-sm">
                          <div className="flex items-center gap-1">
                            <Eye size={16} />
                            {(post.views || 0).toLocaleString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart size={16} />
                            {post.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={16} />
                            {post.readTime}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-8">
                      <div className="flex items-center gap-2 mb-4">
                        {getCategoryIcon(post.category)}
                        <span className="text-purple-300 text-sm font-medium">
                          {migrationBlogCategories.find(cat => cat.id === post.category)?.name}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-gray-300 mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                            <User size={16} className="text-white" />
                          </div>
                          <div>
                            <p className="text-white text-sm font-medium">{post.author.name}</p>
                            <p className="text-gray-400 text-xs">{formatDate(post.publishDate || post.publishedAt)}</p>
                          </div>
                        </div>

                        <Link href={`/blog/${post.id}`}>
                          <button className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors">
                            Read More
                            <ArrowRight size={16} />
                          </button>
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.section>
          )}

          {/* Category Filter Tabs */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-12"
          >
            <div className="flex flex-wrap gap-4 justify-center">
              {migrationBlogCategories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg scale-105'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white hover:scale-105'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-lg">{category.icon}</span>
                  {category.name}
                  <motion.span 
                    className={`px-2 py-1 rounded-full text-xs ${
                      selectedCategory === category.id 
                        ? 'bg-white/20 text-white' 
                        : 'bg-gray-600 text-gray-300'
                    }`}
                    animate={{ scale: selectedCategory === category.id ? 1.1 : 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {category.count}
                  </motion.span>
                </motion.button>
              ))}
            </div>
          </motion.section>

          {/* Blog Posts Grid */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-white">
                {selectedCategory === 'all' ? 'All Articles' : migrationBlogCategories.find(cat => cat.id === selectedCategory)?.name}
              </h2>
              <span className="text-gray-400">
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
              </span>
            </div>

            {filteredPosts.length === 0 ? (
              <div className="text-center py-20">
                <Search className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">No articles found</h3>
                <p className="text-gray-400 mb-8">
                  Try adjusting your search terms or browse different categories.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 rounded-3xl overflow-hidden group hover:scale-[1.02] transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20"
                    whileHover={{ y: -5 }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image 
                        src={post.image} 
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      {post.featured && (
                        <div className="absolute top-3 left-3">
                          <span className="px-2 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-medium rounded-full">
                            Featured
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        {getCategoryIcon(post.category)}
                        <span className="text-purple-300 text-sm font-medium">
                          {migrationBlogCategories.find(cat => cat.id === post.category)?.name}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Eye size={14} />
                            {(post.views || 0).toLocaleString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={14} />
                            {post.readTime}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          {formatDate(post.publishDate || post.publishedAt)}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                            <User size={12} className="text-white" />
                          </div>
                          <span className="text-gray-300 text-sm">{post.author.name}</span>
                        </div>

                        <Link href={`/blog/${post.id}`}>
                          <button className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors text-sm font-medium">
                            Read More
                            <ArrowRight size={14} />
                          </button>
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </motion.section>

          {/* Enhanced Newsletter Subscription */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-20"
          >
            <div className="bg-gradient-to-br from-purple-600/20 via-pink-600/10 to-blue-600/20 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-2xl"></div>
              
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="relative z-10"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/30 to-blue-500/30 text-purple-300 text-sm font-medium rounded-full border border-purple-400/30 backdrop-blur-md mb-6">
                  <Sparkles className="w-4 h-4" />
                  📧 Newsletter
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Stay Updated with Migration Insights
                </h2>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
                  Get the latest immigration updates, expert tips, and success stories delivered to your inbox every week.
                </p>
                
                <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
                  <div className="relative flex-1">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="w-full px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-md text-lg transition-all duration-300 hover:bg-white/15"
                    />
                  </div>
                  <motion.button 
                    className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Subscribe Now
                  </motion.button>
                </div>
                
                <p className="text-gray-400 text-sm mt-6">
                  Join 25,000+ subscribers. Unsubscribe anytime.
                </p>
              </motion.div>
            </div>
          </motion.section>
        </div>
      </section>

      <Footer />
    </div>
  );
}
