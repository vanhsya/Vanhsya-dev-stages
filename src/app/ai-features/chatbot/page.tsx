export default function AIFeaturesChatbotPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Immigration Chatbot
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get instant, intelligent answers to all your immigration questions 24/7
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg h-96 flex flex-col">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-t-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <span className="text-xl">🤖</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">VANHSYA AI Assistant</h3>
                    <p className="text-sm opacity-90">Online - Ready to help</p>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm">🤖</span>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3 max-w-md">
                    <p className="text-sm">Hello! I'm your AI immigration assistant. I can help you with eligibility assessments, document requirements, processing times, and much more. What would you like to know?</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 justify-end">
                  <div className="bg-blue-600 text-white rounded-lg p-3 max-w-md">
                    <p className="text-sm">What are the requirements for Canada Express Entry?</p>
                  </div>
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-sm">👤</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm">🤖</span>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3 max-w-md">
                    <p className="text-sm">For Canada Express Entry, you need:</p>
                    <ul className="text-sm mt-2 space-y-1">
                      <li>• Language test results (IELTS/CELPIP/TEF)</li>
                      <li>• Educational credential assessment</li>
                      <li>• Work experience documentation</li>
                      <li>• Minimum CRS score of 75+ (currently ~480 for invitations)</li>
                    </ul>
                    <p className="text-sm mt-2">Would you like me to assess your eligibility?</p>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Type your immigration question..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">🎯 Quick Topics</h3>
              <div className="space-y-2">
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                  Check my eligibility
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                  Required documents
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                  Processing times
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                  Application costs
                </button>
                <button className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                  Language requirements
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">🌟 AI Capabilities</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Real-time policy updates</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Multi-language support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Document analysis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Success rate predictions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Personalized recommendations</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-2">💬 Available 24/7</h3>
              <p className="text-sm mb-4">Get instant answers any time, anywhere. Our AI never sleeps!</p>
              <div className="text-xs opacity-90">
                Response time: &lt; 2 seconds
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Instant Responses</h3>
            <p className="text-gray-600 text-sm">Get immediate answers to complex immigration questions</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Accurate Information</h3>
            <p className="text-gray-600 text-sm">Trained on latest immigration laws and policies</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔒</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Secure & Private</h3>
            <p className="text-gray-600 text-sm">Your conversations are encrypted and confidential</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Common Questions Our AI Handles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-medium text-gray-900">Eligibility Assessments</h4>
                <p className="text-sm text-gray-600">Complete evaluation of your immigration prospects</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-medium text-gray-900">Document Requirements</h4>
                <p className="text-sm text-gray-600">Detailed lists of required documentation</p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-medium text-gray-900">Processing Times</h4>
                <p className="text-sm text-gray-600">Current wait times for all immigration programs</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border-l-4 border-orange-500 pl-4">
                <h4 className="font-medium text-gray-900">Application Costs</h4>
                <p className="text-sm text-gray-600">Complete breakdown of fees and expenses</p>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h4 className="font-medium text-gray-900">Policy Updates</h4>
                <p className="text-sm text-gray-600">Latest changes in immigration regulations</p>
              </div>
              <div className="border-l-4 border-indigo-500 pl-4">
                <h4 className="font-medium text-gray-900">Country Comparisons</h4>
                <p className="text-sm text-gray-600">Side-by-side analysis of immigration options</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Start Chatting with Our AI Today</h2>
          <p className="text-lg mb-6">Join thousands who get instant immigration guidance</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Launch Chatbot Now
          </button>
        </div>
      </div>
    </div>
  );
}
