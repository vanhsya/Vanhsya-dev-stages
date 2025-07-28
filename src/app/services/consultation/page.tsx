export default function ConsultationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Immigration Consultation
          </h1>
          <p className="text-xl text-gray-600">
            Get expert guidance from certified immigration consultants
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold mb-6">Book Your Consultation</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Country
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                  <option>Select Country</option>
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>USA</option>
                  <option>UK</option>
                  <option>Germany</option>
                  <option>New Zealand</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Immigration Category
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                  <option>Select Category</option>
                  <option>Skilled Worker</option>
                  <option>Study Abroad</option>
                  <option>Family Reunification</option>
                  <option>Business/Investor</option>
                  <option>Work Permit</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tell us about your situation
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Describe your immigration goals and current situation..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-teal-600 text-white py-3 px-6 rounded-lg hover:bg-teal-700 transition-colors font-semibold"
              >
                Book Free Consultation
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">🎯 What to Expect</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-1">
                    <span className="text-xs font-bold text-teal-600">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Initial Assessment</h4>
                    <p className="text-sm text-gray-600">Complete evaluation of your eligibility and options</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-1">
                    <span className="text-xs font-bold text-teal-600">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Strategy Development</h4>
                    <p className="text-sm text-gray-600">Personalized immigration strategy and timeline</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-1">
                    <span className="text-xs font-bold text-teal-600">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Action Plan</h4>
                    <p className="text-sm text-gray-600">Clear next steps and document requirements</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">⏰ Consultation Options</h3>
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium text-gray-900">Free Initial Call</h4>
                    <span className="text-green-600 font-bold">FREE</span>
                  </div>
                  <p className="text-sm text-gray-600">30-minute phone consultation</p>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium text-gray-900">Detailed Assessment</h4>
                    <span className="text-blue-600 font-bold">$150</span>
                  </div>
                  <p className="text-sm text-gray-600">90-minute comprehensive evaluation</p>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium text-gray-900">VIP Consultation</h4>
                    <span className="text-purple-600 font-bold">$300</span>
                  </div>
                  <p className="text-sm text-gray-600">In-person or video call with senior consultant</p>
                </div>
              </div>
            </div>

            <div className="bg-teal-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3 text-teal-800">💡 Why Choose Our Consultation?</h3>
              <ul className="space-y-2 text-sm text-teal-700">
                <li>• Regulated Canadian Immigration Consultants (RCIC)</li>
                <li>• 15+ years of combined experience</li>
                <li>• 98% success rate in immigration applications</li>
                <li>• Personalized strategies for each client</li>
                <li>• Transparent pricing with no hidden fees</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Your Immigration Journey?</h2>
          <p className="text-lg mb-6">Book your free consultation today and take the first step</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Call Now: +1 (555) 123-4567
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-teal-600 transition-colors">
              Schedule Online
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
