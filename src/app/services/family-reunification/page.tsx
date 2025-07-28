export default function FamilyReunificationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Family Reunification Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Bring your loved ones together through comprehensive family immigration programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👨‍👩‍👧‍👦</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Spouse Sponsorship</h3>
            <p className="text-gray-600">Reunite with your spouse through immigration sponsorship programs</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👶</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Child Sponsorship</h3>
            <p className="text-gray-600">Bring your dependent children to join you in your new country</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👴</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Parent Sponsorship</h3>
            <p className="text-gray-600">Special programs to sponsor parents and grandparents</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Sponsorship Programs by Country</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="border-l-4 border-red-500 pl-6">
                <h3 className="text-lg font-semibold mb-2">🇨🇦 Canada Family Class</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Spouse/Common-law Partner</li>
                  <li>• Dependent Children</li>
                  <li>• Parents & Grandparents Program</li>
                  <li>• Processing: 12-24 months</li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-500 pl-6">
                <h3 className="text-lg font-semibold mb-2">🇦🇺 Australia Partner Visa</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Spouse/De facto Partner</li>
                  <li>• Prospective Marriage Visa</li>
                  <li>• Child Visa (101/802)</li>
                  <li>• Processing: 12-36 months</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="border-l-4 border-green-500 pl-6">
                <h3 className="text-lg font-semibold mb-2">🇺🇸 USA Family-Based Immigration</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Immediate Relatives (IR)</li>
                  <li>• Family Preference Categories</li>
                  <li>• K-1 Fiancé(e) Visa</li>
                  <li>• Processing: 8-33 months</li>
                </ul>
              </div>

              <div className="border-l-4 border-purple-500 pl-6">
                <h3 className="text-lg font-semibold mb-2">🇬🇧 UK Family Visa</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Spouse/Partner Visa</li>
                  <li>• Child Dependent Visa</li>
                  <li>• Parent of British Child</li>
                  <li>• Processing: 2-6 months</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">📋 Required Documents</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-rose-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Marriage Certificate (for spouse sponsorship)</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-rose-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Birth Certificates for all family members</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-rose-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Proof of Relationship Evidence</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-rose-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Financial Support Documentation</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-rose-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Medical Examinations</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">💡 Key Success Factors</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Genuine relationship evidence</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Meeting income requirements</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Complete documentation</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Timely application submission</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Professional legal guidance</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-600 to-pink-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Reunite Your Family Today</h2>
          <p className="text-lg mb-6">Expert guidance to bring your loved ones home</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-rose-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Free Assessment
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-rose-600 transition-colors">
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
