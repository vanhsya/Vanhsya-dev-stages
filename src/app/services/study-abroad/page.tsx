export default function StudyAbroadPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Study Abroad Programs
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Launch your international education journey with our comprehensive study abroad services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎓</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">University Selection</h3>
            <p className="text-gray-600">Find the perfect institution matching your academic goals and budget</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📝</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Application Support</h3>
            <p className="text-gray-600">Complete assistance with applications, essays, and documentation</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✈️</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Visa Processing</h3>
            <p className="text-gray-600">Expert guidance through student visa requirements and procedures</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Popular Study Destinations</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-lg mb-2">🇨🇦 Canada</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Post-graduation work permits</li>
                <li>• Path to permanent residence</li>
                <li>• High-quality education</li>
              </ul>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-lg mb-2">🇦🇺 Australia</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• World-class universities</li>
                <li>• Work while studying</li>
                <li>• Graduate visa options</li>
              </ul>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-lg mb-2">🇺🇸 USA</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Prestigious institutions</li>
                <li>• Optional practical training</li>
                <li>• Research opportunities</li>
              </ul>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-lg mb-2">🇬🇧 UK</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Graduate route visa</li>
                <li>• Shorter program duration</li>
                <li>• Historic universities</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">📚 Academic Programs</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Undergraduate Programs</span>
                <span className="text-emerald-600 font-medium">3-4 years</span>
              </div>
              <div className="flex justify-between">
                <span>Master's Programs</span>
                <span className="text-emerald-600 font-medium">1-2 years</span>
              </div>
              <div className="flex justify-between">
                <span>PhD Programs</span>
                <span className="text-emerald-600 font-medium">3-5 years</span>
              </div>
              <div className="flex justify-between">
                <span>Certificate Programs</span>
                <span className="text-emerald-600 font-medium">6-12 months</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">💰 Financial Planning</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Tuition Fees</span>
                <span className="text-blue-600 font-medium">$15k-50k/year</span>
              </div>
              <div className="flex justify-between">
                <span>Living Expenses</span>
                <span className="text-blue-600 font-medium">$10k-25k/year</span>
              </div>
              <div className="flex justify-between">
                <span>Scholarships Available</span>
                <span className="text-green-600 font-medium">Up to 100%</span>
              </div>
              <div className="flex justify-between">
                <span>Education Loans</span>
                <span className="text-purple-600 font-medium">Assistance Available</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Start Your Study Abroad Journey</h2>
          <p className="text-lg mb-6">Get personalized guidance and scholarship opportunities</p>
          <button className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Book Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
