export default function CostCalculatorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Immigration Cost Calculator
          </h1>
          <p className="text-xl text-gray-600">
            Calculate the total cost of your immigration journey
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold mb-6">Calculate Your Costs</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Destination Country
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    <option>Select Country</option>
                    <option>Canada</option>
                    <option>Australia</option>
                    <option>USA</option>
                    <option>UK</option>
                    <option>Germany</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Visa Category
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    <option>Select Visa Type</option>
                    <option>Skilled Worker</option>
                    <option>Student Visa</option>
                    <option>Family Reunification</option>
                    <option>Business/Investor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Applicants
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Include Dependents
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input type="radio" name="dependents" value="yes" className="mr-2" />
                      Yes
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="dependents" value="no" className="mr-2" />
                      No
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Calculate Costs
                </button>
              </form>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Cost Breakdown</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Government Fees</span>
                  <span className="font-semibold">$1,500</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Fees</span>
                  <span className="font-semibold">$2,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Document Preparation</span>
                  <span className="font-semibold">$500</span>
                </div>
                <div className="flex justify-between">
                  <span>Translation & Notarization</span>
                  <span className="font-semibold">$300</span>
                </div>
                <hr className="my-4" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Estimated Cost</span>
                  <span className="text-green-600">$4,300</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  💡 Costs may vary based on individual circumstances. 
                  Schedule a consultation for accurate pricing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
