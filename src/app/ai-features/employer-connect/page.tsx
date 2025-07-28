export default function EmployerConnectPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Employer Connect
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Smart AI matching between skilled professionals and verified international employers
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">🏢</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">For Job Seekers</h2>
                <p className="text-gray-600">Find verified employers worldwide</p>
              </div>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Profession
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option>Select your profession</option>
                  <option>Software Engineer</option>
                  <option>Healthcare Professional</option>
                  <option>Engineer</option>
                  <option>Teacher/Professor</option>
                  <option>Marketing Specialist</option>
                  <option>Financial Analyst</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Years of Experience
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option>Select experience level</option>
                  <option>0-2 years</option>
                  <option>3-5 years</option>
                  <option>6-10 years</option>
                  <option>10+ years</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Countries
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">Canada</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">Australia</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">USA</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">UK</span>
                  </label>
                </div>
              </div>

              <button className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                Find Matching Employers
              </button>
            </form>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">👥</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">For Employers</h2>
                <p className="text-gray-600">Access global talent pool</p>
              </div>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Size
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Select company size</option>
                  <option>1-10 employees</option>
                  <option>11-50 employees</option>
                  <option>51-200 employees</option>
                  <option>200+ employees</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Looking for
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Select role type</option>
                  <option>Full-time employees</option>
                  <option>Contract workers</option>
                  <option>Interns</option>
                  <option>Consultants</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Skills Required
                </label>
                <input
                  type="text"
                  placeholder="e.g., React, Python, Data Analysis"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                Find Qualified Candidates
              </button>
            </form>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">🎯 AI Matching Process</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="font-semibold mb-2">Profile Analysis</h3>
              <p className="text-sm text-gray-600">AI analyzes skills, experience, and preferences</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="font-semibold mb-2">Smart Matching</h3>
              <p className="text-sm text-gray-600">Advanced algorithms find perfect matches</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✅</span>
              </div>
              <h3 className="font-semibold mb-2">Verification</h3>
              <p className="text-sm text-gray-600">All employers and candidates are verified</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="font-semibold mb-2">Connection</h3>
              <p className="text-sm text-gray-600">Secure platform for initial communication</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-4">🌟 Recent Success Stories</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-medium text-gray-900">Software Engineer → Canada</h4>
                <p className="text-sm text-gray-600">Matched with tech startup in Toronto, visa approved in 3 months</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-medium text-gray-900">Nurse → Australia</h4>
                <p className="text-sm text-gray-600">Connected with hospital in Sydney, skilled visa processed</p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-medium text-gray-900">Marketing Manager → UK</h4>
                <p className="text-sm text-gray-600">Joined London agency, skilled worker visa obtained</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-4">📈 Platform Statistics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Active Employers</span>
                <span className="font-bold text-green-600">2,847+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Job Seekers</span>
                <span className="font-bold text-blue-600">15,392+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Successful Matches</span>
                <span className="font-bold text-purple-600">4,203</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Visa Approvals</span>
                <span className="font-bold text-orange-600">96.8%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-2">🎯 Perfect Matching</h3>
            <p className="text-sm mb-4">AI ensures 95%+ compatibility between employers and candidates</p>
            <div className="text-xs opacity-90">
              Based on skills, experience, and cultural fit
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-2">🔒 Verified Network</h3>
            <p className="text-sm mb-4">All employers undergo thorough verification process</p>
            <div className="text-xs opacity-90">
              Licensed, legitimate businesses only
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-2">⚡ Fast Results</h3>
            <p className="text-sm mb-4">Average time to first match: 48 hours</p>
            <div className="text-xs opacity-90">
              Real-time notifications for new opportunities
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Connect with Global Opportunities</h2>
          <p className="text-lg mb-6">Join thousands who found their dream job abroad through AI matching</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Create Profile
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
              Post a Job
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
