export default function ScamShieldPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Scam Shield Protection
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Advanced AI technology protecting you from immigration fraud and scams
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">🛡️</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Real-Time Scam Detection</h2>
                  <p className="text-gray-600">AI-powered protection against immigration fraud</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="border rounded-lg p-4 bg-green-50 border-green-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-green-800">Consultant Verified</h3>
                      <p className="text-sm text-green-700">Licensed immigration consultant confirmed</p>
                    </div>
                  </div>
                </div>

                <div className="border rounded-lg p-4 bg-red-50 border-red-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">⚠</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-red-800">Potential Scam Detected</h3>
                      <p className="text-sm text-red-700">Suspicious communication patterns identified</p>
                    </div>
                  </div>
                </div>

                <div className="border rounded-lg p-4 bg-yellow-50 border-yellow-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">!</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-yellow-800">Requires Verification</h3>
                      <p className="text-sm text-yellow-700">Additional verification recommended</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">🔍 Scam Verification Tool</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Check Consultant/Agency
                    </label>
                    <input
                      type="text"
                      placeholder="Enter consultant name or license number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Verify Communication
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Paste suspicious email or message content"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    ></textarea>
                  </div>
                  <button className="w-full bg-red-600 text-white py-3 px-6 rounded-lg hover:bg-red-700 transition-colors font-semibold">
                    Scan for Threats
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">🚨 Common Scam Alerts</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <span className="text-sm text-gray-700">Guaranteed visa approvals</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <span className="text-sm text-gray-700">Upfront payment demands</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <span className="text-sm text-gray-700">Unlicensed consultants</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <span className="text-sm text-gray-700">Fake job offers</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <span className="text-sm text-gray-700">Pressure tactics</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">🛡️ Protection Features</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Real-time threat detection</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Consultant verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Fraud pattern analysis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Secure communication</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">24/7 monitoring</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-500 to-orange-600 text-white rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-2">⚡ Report Suspicious Activity</h3>
              <p className="text-sm mb-4">Help protect others by reporting potential scams</p>
              <button className="bg-white text-red-600 px-4 py-2 rounded text-sm font-medium hover:bg-gray-100 transition-colors">
                Report Now
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">🎯 How Our AI Protects You</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔍</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Pattern Recognition</h3>
              <p className="text-gray-600 text-sm">AI analyzes communication patterns to identify potential fraud indicators</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Real-Time Alerts</h3>
              <p className="text-gray-600 text-sm">Instant notifications when suspicious activity is detected</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Verified Network</h3>
              <p className="text-gray-600 text-sm">Access only verified and licensed immigration professionals</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-4">📊 Scam Statistics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Scams Detected</span>
                <span className="font-bold text-red-600">2,847</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Users Protected</span>
                <span className="font-bold text-green-600">15,392</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Detection Accuracy</span>
                <span className="font-bold text-blue-600">97.3%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Average Loss Prevented</span>
                <span className="font-bold text-purple-600">$4,500</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-4">🚀 AI Technology Stack</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-700">Natural Language Processing</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700">Machine Learning Algorithms</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-700">Behavioral Analysis</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Real-time Database Verification</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">Continuous Learning System</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Stay Protected with AI Scam Shield</h2>
          <p className="text-lg mb-6">Join the fight against immigration fraud with advanced AI protection</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Activate Protection
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
