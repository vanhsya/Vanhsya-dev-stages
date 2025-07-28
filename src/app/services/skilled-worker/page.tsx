import Image from 'next/image';

export default function SkilledWorkerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Skilled Worker Immigration
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Navigate your path to permanent residency through skilled worker programs in top immigration destinations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Eligibility Assessment</h3>
            <p className="text-gray-600">Complete evaluation of your qualifications and experience</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Document Preparation</h3>
            <p className="text-gray-600">Professional assistance with all required documentation</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Fast-Track Processing</h3>
            <p className="text-gray-600">Expedited application processing and submission</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Popular Skilled Worker Programs</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border rounded-lg p-6">
              <div className="flex items-center mb-4">
                <img src="/images/flags/canada.png" alt="Canada" className="w-8 h-6 mr-3" />
                <h3 className="text-lg font-semibold">Canada Express Entry</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Federal Skilled Worker Program</li>
                <li>• Canadian Experience Class</li>
                <li>• Federal Skilled Trades Program</li>
                <li>• Processing time: 6-8 months</li>
              </ul>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Learn More
              </button>
            </div>

            <div className="border rounded-lg p-6">
              <div className="flex items-center mb-4">
                <img src="/images/flags/australia.png" alt="Australia" className="w-8 h-6 mr-3" />
                <h3 className="text-lg font-semibold">Australia SkillSelect</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Skilled Independent (189)</li>
                <li>• Skilled Nominated (190)</li>
                <li>• Skilled Work Regional (491)</li>
                <li>• Processing time: 8-12 months</li>
              </ul>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Learn More
              </button>
            </div>

            <div className="border rounded-lg p-6">
              <div className="flex items-center mb-4">
                <img src="/images/flags/uk.png" alt="UK" className="w-8 h-6 mr-3" />
                <h3 className="text-lg font-semibold">UK Skilled Worker Visa</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Job offer required</li>
                <li>• Eligible occupation list</li>
                <li>• English language requirement</li>
                <li>• Processing time: 3-8 weeks</li>
              </ul>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Learn More
              </button>
            </div>

            <div className="border rounded-lg p-6">
              <div className="flex items-center mb-4">
                <img src="/images/flags/germany.png" alt="Germany" className="w-8 h-6 mr-3" />
                <h3 className="text-lg font-semibold">Germany EU Blue Card</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• University degree required</li>
                <li>• Minimum salary threshold</li>
                <li>• Path to permanent residence</li>
                <li>• Processing time: 1-3 months</li>
              </ul>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg mb-6">Get a free assessment and personalized immigration strategy</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Book Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
