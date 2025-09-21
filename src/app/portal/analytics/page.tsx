'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Calendar,
  FileText,
  Globe,
  Activity
} from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

// Mock analytics data - in a real app, this would come from an API
const analyticsData = {
  overview: {
    totalApplications: 1247,
    successRate: 96.2,
    averageProcessingTime: 45,
    activeClients: 89
  },
  monthlyStats: [
    { month: 'Jan', applications: 98, success: 94 },
    { month: 'Feb', applications: 112, success: 97 },
    { month: 'Mar', applications: 89, success: 95 },
    { month: 'Apr', applications: 134, success: 98 },
    { month: 'May', applications: 156, success: 96 },
    { month: 'Jun', applications: 142, success: 97 }
  ],
  countryStats: [
    { country: 'Canada', applications: 456, percentage: 36.6 },
    { country: 'Australia', applications: 298, percentage: 23.9 },
    { country: 'UK', applications: 234, percentage: 18.8 },
    { country: 'USA', applications: 189, percentage: 15.2 },
    { country: 'Others', applications: 70, percentage: 5.6 }
  ],
  recentActivity: [
    { id: 1, type: 'application', message: 'New Express Entry application submitted', time: '2 hours ago', status: 'success' },
    { id: 2, type: 'document', message: 'Document verification completed for John Smith', time: '4 hours ago', status: 'success' },
    { id: 3, type: 'consultation', message: 'Consultation scheduled with Sarah Johnson', time: '6 hours ago', status: 'pending' },
    { id: 4, type: 'approval', message: 'Visa approved for Maria Garcia', time: '1 day ago', status: 'success' },
    { id: 5, type: 'review', message: 'Application under review - additional documents required', time: '2 days ago', status: 'warning' }
  ]
};

export default function PortalAnalyticsPage() {
  const { user } = useAuth();
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading analytics data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'application':
        return <FileText className="w-4 h-4" />;
      case 'document':
        return <CheckCircle className="w-4 h-4" />;
      case 'consultation':
        return <Calendar className="w-4 h-4" />;
      case 'approval':
        return <CheckCircle className="w-4 h-4" />;
      case 'review':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-600 bg-green-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'warning':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Analytics Dashboard
          </motion.h1>
          <p className="text-xl text-gray-600">
            Comprehensive insights into your immigration services
          </p>
          <div className="mt-6 flex justify-center">
            <div className="bg-white rounded-lg p-1 shadow-md">
              {['1month', '3months', '6months', '1year'].map((timeframe) => (
                <button
                  key={timeframe}
                  onClick={() => setSelectedTimeframe(timeframe)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedTimeframe === timeframe
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-600 hover:text-purple-600'
                  }`}
                >
                  {timeframe === '1month' ? '1 Month' : 
                   timeframe === '3months' ? '3 Months' :
                   timeframe === '6months' ? '6 Months' : '1 Year'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-purple-600">{analyticsData.overview.totalApplications.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-green-600">{analyticsData.overview.successRate}%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Processing Time</p>
                <p className="text-2xl font-bold text-blue-600">{analyticsData.overview.averageProcessingTime} days</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Clients</p>
                <p className="text-2xl font-bold text-orange-600">{analyticsData.overview.activeClients}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts and Activity */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {analyticsData.recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${getStatusColor(activity.status)}`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Country Distribution */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Applications by Country</h3>
            <div className="space-y-4">
              {analyticsData.countryStats.map((country, index) => (
                <div key={country.country} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      index === 0 ? 'bg-purple-500' :
                      index === 1 ? 'bg-blue-500' :
                      index === 2 ? 'bg-green-500' :
                      index === 3 ? 'bg-yellow-500' : 'bg-gray-500'
                    }`}></div>
                    <span className="text-sm text-gray-700">{country.country}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{country.applications}</p>
                    <p className="text-xs text-gray-500">{country.percentage}%</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
