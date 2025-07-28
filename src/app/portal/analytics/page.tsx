export default function PortalAnalyticsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Analytics Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Comprehensive insights into your immigration journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Application Progress</p>
                <p className="text-2xl font-bold text-purple-600">78%</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-xl">📊</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-green-600">96%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-xl">✅</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Time Saved</p>
                <p className="text-2xl font-bold text-blue-600">120hrs</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-xl">⏰</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Documents Ready</p>
                <p className="text-2xl font-bold text-orange-600">12/15</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <span className="text-xl">📄</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-6">Application Timeline</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="font-medium">Eligibility Assessment</p>
                  <p className="text-sm text-gray-600">Completed - March 15, 2025</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="font-medium">Document Collection</p>
                  <p className="text-sm text-gray-600">Completed - April 2, 2025</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="font-medium">Application Submission</p>
                  <p className="text-sm text-gray-600">In Progress - Due July 30, 2025</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-500">Government Review</p>
                  <p className="text-sm text-gray-400">Pending</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-6">Monthly Activity</h3>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📈</div>
                <p className="text-gray-600">Chart showing monthly activity trends</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-xl font-semibold mb-6">Detailed Analytics</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <div className="text-3xl mb-2">🎯</div>
              <h4 className="font-semibold mb-2">Goal Achievement</h4>
              <p className="text-2xl font-bold text-purple-600">85%</p>
              <p className="text-sm text-gray-600">On track for visa approval</p>
            </div>

            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="text-3xl mb-2">⚡</div>
              <h4 className="font-semibold mb-2">Processing Speed</h4>
              <p className="text-2xl font-bold text-blue-600">2.3x</p>
              <p className="text-sm text-gray-600">Faster than average</p>
            </div>

            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-3xl mb-2">💰</div>
              <h4 className="font-semibold mb-2">Cost Efficiency</h4>
              <p className="text-2xl font-bold text-green-600">$2,450</p>
              <p className="text-sm text-gray-600">Saved vs. traditional methods</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
