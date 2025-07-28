export default function BusinessInvestorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Business & Investor Immigration
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expand your business globally through investor and entrepreneur immigration programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💼</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Startup Visa</h3>
            <p className="text-gray-600">Launch innovative businesses in global markets</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Investor Programs</h3>
            <p className="text-gray-600">Direct investment paths to permanent residency</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🏭</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Self-Employed</h3>
            <p className="text-gray-600">Special programs for self-employed professionals</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Investment Programs by Country</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  🇨🇦 Canada Investor Programs
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Start-up Visa Program</span>
                    <span className="text-green-600 font-medium">$200k+ investment</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Self-employed Persons</span>
                    <span className="text-blue-600 font-medium">$300k+ net worth</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quebec Investor Program</span>
                    <span className="text-purple-600 font-medium">$2M net worth</span>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  🇦🇺 Australia Business Visas
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Business Innovation (188A)</span>
                    <span className="text-green-600 font-medium">$800k+ turnover</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Investor Stream (188B)</span>
                    <span className="text-blue-600 font-medium">$2.5M investment</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Significant Investor (188C)</span>
                    <span className="text-purple-600 font-medium">$5M investment</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  🇺🇸 USA Investment Visas
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>EB-5 Investor Visa</span>
                    <span className="text-green-600 font-medium">$800k-1.8M</span>
                  </div>
                  <div className="flex justify-between">
                    <span>E-2 Treaty Investor</span>
                    <span className="text-blue-600 font-medium">$100k+ investment</span>
                  </div>
                  <div className="flex justify-between">
                    <span>L-1 Intracompany Transfer</span>
                    <span className="text-purple-600 font-medium">Business expansion</span>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  🇬🇧 UK Business Visas
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Innovator Founder Visa</span>
                    <span className="text-green-600 font-medium">£50k+ investment</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Global Talent Visa</span>
                    <span className="text-blue-600 font-medium">Exceptional talent</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Investor Visa (Tier 1)</span>
                    <span className="text-purple-600 font-medium">£2M investment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">📈 Investment Requirements</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-amber-500 pl-4">
                <h4 className="font-medium text-gray-900">Minimum Investment</h4>
                <p className="text-sm text-gray-600">Varies by country and program ($100k - $5M)</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-medium text-gray-900">Business Experience</h4>
                <p className="text-sm text-gray-600">2-5 years of relevant business experience</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-medium text-gray-900">Net Worth Requirements</h4>
                <p className="text-sm text-gray-600">Demonstrable assets and financial capacity</p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-medium text-gray-900">Job Creation</h4>
                <p className="text-sm text-gray-600">Some programs require local job creation</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">🎯 Our Services</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-gray-700">Business plan development</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-gray-700">Investment structuring advice</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-gray-700">Due diligence support</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-gray-700">Visa application preparation</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-gray-700">Post-landing business setup</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Expand Your Business Globally?</h2>
          <p className="text-lg mb-6">Get expert guidance on the best investment immigration pathway</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-amber-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Investment Assessment
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-amber-600 transition-colors">
              Schedule Meeting
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
