import { FixedHomeButton } from '@/components/ui/HomeButton';

export default function AIFeaturesPage() {
  return (
    <>
      <FixedHomeButton />
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Immigration Features
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Revolutionary artificial intelligence tools designed to streamline your immigration journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-violet-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="text-lg font-semibold mb-2 text-center">AI Chatbot</h3>
            <p className="text-gray-600 text-center mb-4">24/7 intelligent support for all your immigration questions</p>
            <button className="w-full bg-violet-600 text-white py-2 px-4 rounded-lg hover:bg-violet-700 transition-colors">
              Try Chatbot
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🛡️</span>
            </div>
            <h3 className="text-lg font-semibold mb-2 text-center">Scam Shield</h3>
            <p className="text-gray-600 text-center mb-4">AI protection against immigration fraud and scams</p>
            <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors">
              Learn More
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🏢</span>
            </div>
            <h3 className="text-lg font-semibold mb-2 text-center">Employer Connect</h3>
            <p className="text-gray-600 text-center mb-4">Smart matching with verified employers worldwide</p>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
              Connect Now
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold mb-2 text-center">Smart Analytics</h3>
            <p className="text-gray-600 text-center mb-4">AI-driven insights for optimal application timing</p>
            <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
              View Analytics
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📝</span>
            </div>
            <h3 className="text-lg font-semibold mb-2 text-center">Document AI</h3>
            <p className="text-gray-600 text-center mb-4">Intelligent document verification and processing</p>
            <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
              Upload Documents
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-lg font-semibold mb-2 text-center">Success Predictor</h3>
            <p className="text-gray-600 text-center mb-4">AI prediction of application success rates</p>
            <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
              Check Success Rate
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-center">How Our AI Works</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🧠</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Machine Learning</h3>
              <p className="text-gray-600 text-sm">Advanced algorithms trained on thousands of successful immigration cases</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Real-Time Processing</h3>
              <p className="text-gray-600 text-sm">Instant analysis and recommendations based on current immigration policies</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Secure & Private</h3>
              <p className="text-gray-600 text-sm">Bank-level encryption with complete data privacy protection</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl text-white p-8">
            <h3 className="text-xl font-bold mb-4">🚀 Next-Generation Technology</h3>
            <ul className="space-y-2 text-sm">
              <li>• Natural Language Processing for document analysis</li>
              <li>• Computer Vision for document verification</li>
              <li>• Predictive Analytics for success forecasting</li>
              <li>• Automated compliance checking</li>
              <li>• Real-time policy updates integration</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-bold mb-4 text-gray-900">📈 AI Performance Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Accuracy Rate</span>
                <span className="font-bold text-green-600">99.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Processing Speed</span>
                <span className="font-bold text-blue-600">10x Faster</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Success Prediction</span>
                <span className="font-bold text-purple-600">94% Accurate</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">User Satisfaction</span>
                <span className="font-bold text-orange-600">98.7%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Experience the Future of Immigration</h2>
          <p className="text-lg mb-6">Join thousands who have revolutionized their immigration journey with AI</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-violet-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Try AI Features Free
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-violet-600 transition-colors">
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
