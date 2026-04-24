'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function QuantumRevolutions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Quantum Revolutions</h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">Next‑gen blockchain and AI experiences powering immigration payments, wallets, and trust at scale.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/special/quantum-wallet" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">Explore Quantum Wallet</Link>
            <Link href="/consultation" className="border-2 border-purple-200 text-purple-700 px-8 py-4 rounded-xl font-semibold hover:bg-purple-50 transition-colors">Book Free Consultation</Link>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-2 text-gray-900">AI‑Driven Payments</h3>
            <p className="text-gray-600">Milestone‑based billing and smart contracts ensure transparency and success alignment.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Web3 Wallet Integration</h3>
            <p className="text-gray-600">Connect wallets, view balances, and transact securely with quantum‑grade protection.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Trust & Security</h3>
            <p className="text-gray-600">Advanced encryption and automated refunds provide peace of mind.</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}