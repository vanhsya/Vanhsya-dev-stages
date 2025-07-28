export default function ReferralProgramPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            VANHSYA Referral Program
          </h1>
          <p className="text-xl text-gray-600">
            Earn rewards while helping others achieve their immigration dreams
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Refer Friends</h3>
            <p className="text-gray-600 text-sm">Share VANHSYA with friends and family</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Earn Rewards</h3>
            <p className="text-gray-600 text-sm">Get $500 for each successful referral</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎉</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Everyone Wins</h3>
            <p className="text-gray-600 text-sm">Your friend gets 10% discount too</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-600 to-yellow-600 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Start Referring Today</h2>
          <p className="text-lg mb-6">Join our referral program and start earning rewards</p>
          <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Join Referral Program
          </button>
        </div>
      </div>
    </div>
  );
}
