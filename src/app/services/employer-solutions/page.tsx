export default function EmployerSolutionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Employer Solutions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive immigration solutions for employers seeking international talent
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🏢</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Work Permits</h3>
            <p className="text-gray-600">Fast-track work permits for your international employees</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Talent Acquisition</h3>
            <p className="text-gray-600">Connect with qualified international professionals</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Compliance Support</h3>
            <p className="text-gray-600">Ensure full compliance with immigration regulations</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Work Permit Programs</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3 text-indigo-600">
                  🇨🇦 Canada Work Permits
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>• Temporary Foreign Worker Program (TFWP)</li>
                  <li>• International Mobility Program (IMP)</li>
                  <li>• Global Talent Stream</li>
                  <li>• LMIA Processing Support</li>
                </ul>
                <div className="mt-3 text-sm text-gray-600">
                  Processing: 2-16 weeks
                </div>
              </div>

              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3 text-blue-600">
                  🇦🇺 Australia Work Visas
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>• Temporary Skill Shortage (TSS) Visa</li>
                  <li>• Employer Nomination Scheme (ENS)</li>
                  <li>• Regional Sponsored Migration Scheme</li>
                  <li>• Labour Agreement Stream</li>
                </ul>
                <div className="mt-3 text-sm text-gray-600">
                  Processing: 1-6 months
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3 text-green-600">
                  🇺🇸 USA Work Visas
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>• H-1B Specialty Occupation</li>
                  <li>• L-1 Intracompany Transferee</li>
                  <li>• O-1 Extraordinary Ability</li>
                  <li>• TN NAFTA Professional</li>
                </ul>
                <div className="mt-3 text-sm text-gray-600">
                  Processing: 2-8 months
                </div>
              </div>

              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3 text-purple-600">
                  🇬🇧 UK Work Visas
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>• Skilled Worker Visa</li>
                  <li>• Intra-company Transfer Visa</li>
                  <li>• Global Talent Visa</li>
                  <li>• Health and Care Worker Visa</li>
                </ul>
                <div className="mt-3 text-sm text-gray-600">
                  Processing: 3-8 weeks
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">💼 Our Employer Services</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">LMIA & Labor Market Testing</h4>
                  <p className="text-sm text-gray-600">Complete support for labor market impact assessments</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Sponsorship License Applications</h4>
                  <p className="text-sm text-gray-600">Obtain employer sponsorship licenses and certifications</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center mt-0.5">
                  <span className="text-xs">✓</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Compliance Management</h4>
                  <p className="text-sm text-gray-600">Ongoing compliance monitoring and reporting</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">📊 Why Choose Our Services</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Success Rate</span>
                <span className="font-semibold text-green-600">98%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Average Processing Time</span>
                <span className="font-semibold text-blue-600">50% Faster</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Client Satisfaction</span>
                <span className="font-semibold text-purple-600">99.5%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Compliance Rate</span>
                <span className="font-semibold text-indigo-600">100%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-indigo-500 to-blue-600 text-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-2">🚀 Express Service</h3>
            <p className="text-sm mb-4">Expedited processing for urgent hiring needs</p>
            <button className="bg-white text-indigo-600 px-4 py-2 rounded font-medium text-sm hover:bg-gray-100 transition-colors">
              Learn More
            </button>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-2">📋 Compliance Audit</h3>
            <p className="text-sm mb-4">Complete review of your immigration compliance</p>
            <button className="bg-white text-green-600 px-4 py-2 rounded font-medium text-sm hover:bg-gray-100 transition-colors">
              Book Audit
            </button>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-2">🎯 Talent Matching</h3>
            <p className="text-sm mb-4">Connect with pre-qualified international talent</p>
            <button className="bg-white text-purple-600 px-4 py-2 rounded font-medium text-sm hover:bg-gray-100 transition-colors">
              Start Matching
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Partner with Immigration Experts</h2>
          <p className="text-lg mb-6">Streamline your international hiring process today</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Free Consultation
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors">
              Request Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
