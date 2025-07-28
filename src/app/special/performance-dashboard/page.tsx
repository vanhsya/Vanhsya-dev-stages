export default function PerformanceDashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Performance Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Real-time insights into our service performance and client success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">99.2%</div>
              <p className="text-gray-600 text-sm">Success Rate</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">2.3M</div>
              <p className="text-gray-600 text-sm">Cases Processed</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">4.9/5</div>
              <p className="text-gray-600 text-sm">Client Rating</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">24hrs</div>
              <p className="text-gray-600 text-sm">Avg Response Time</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Live Performance Metrics</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Processing Speed</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Document Review</span>
                  <span className="font-semibold">2x faster</span>
                </div>
                <div className="flex justify-between">
                  <span>Application Submission</span>
                  <span className="font-semibold">3x faster</span>
                </div>
                <div className="flex justify-between">
                  <span>Case Resolution</span>
                  <span className="font-semibold">70% faster</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quality Metrics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Accuracy Rate</span>
                  <span className="font-semibold text-green-600">99.8%</span>
                </div>
                <div className="flex justify-between">
                  <span>Client Satisfaction</span>
                  <span className="font-semibold text-blue-600">98.5%</span>
                </div>
                <div className="flex justify-between">
                  <span>On-time Delivery</span>
                  <span className="font-semibold text-purple-600">96.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
