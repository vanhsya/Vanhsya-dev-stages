export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Client Success Stories
          </h1>
          <p className="text-xl text-gray-600">
            Real stories from real people who achieved their immigration dreams
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl">👨‍💻</span>
              </div>
              <div>
                <h3 className="font-semibold">Rajesh Kumar</h3>
                <p className="text-sm text-gray-600">Software Engineer → Canada</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">"VANHSYA's AI system identified the perfect pathway for me. I got my PR in just 6 months!"</p>
            <div className="flex text-yellow-400">
              ⭐⭐⭐⭐⭐
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl">👩‍⚕️</span>
              </div>
              <div>
                <h3 className="font-semibold">Dr. Sarah Ahmed</h3>
                <p className="text-sm text-gray-600">Physician → Australia</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">"The process was seamless. VANHSYA handled everything while I focused on my career."</p>
            <div className="flex text-yellow-400">
              ⭐⭐⭐⭐⭐
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl">👨‍👩‍👧‍👦</span>
              </div>
              <div>
                <h3 className="font-semibold">The Patel Family</h3>
                <p className="text-sm text-gray-600">Family Reunion → UK</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">"We're finally together in London. VANHSYA made our family reunion possible."</p>
            <div className="flex text-yellow-400">
              ⭐⭐⭐⭐⭐
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-6">Join 50,000+ Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">99.2%</div>
              <p className="text-gray-600">Success Rate</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">50,000+</div>
              <p className="text-gray-600">Happy Clients</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">95+</div>
              <p className="text-gray-600">Countries Served</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">4.9/5</div>
              <p className="text-gray-600">Client Rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
