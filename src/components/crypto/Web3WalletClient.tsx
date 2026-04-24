'use client'

import { useState } from 'react'
import { logger } from '@/lib/services/logger'

declare global {
  interface Window { ethereum?: any }
}

export default function Web3WalletClient() {
  const [address, setAddress] = useState<string | null>(null)
  const [network, setNetwork] = useState<string | null>(null)
  const [balance, setBalance] = useState<string | null>(null)
  const [connecting, setConnecting] = useState(false)

  const connect = async () => {
    if (!window.ethereum) return
    setConnecting(true)
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      if (!accounts || !Array.isArray(accounts) || accounts.length === 0) {
        logger.error('No accounts returned from wallet', 'web3-wallet')
        return
      }
      const addr = accounts[0]
      setAddress(addr)
      const { ethers } = await import('ethers')
      const provider = new ethers.BrowserProvider(window.ethereum)
      const net = await provider.getNetwork()
      setNetwork(net.name ? String(net.name) : String(net.chainId))
      const bal = await provider.getBalance(addr)
      setBalance(ethers.formatEther(bal))
    } catch (error) {
      logger.error('Failed to connect wallet', 'web3-wallet', { error: error as Error })
    } finally {
      setConnecting(false)
    }
  }

  const disconnect = () => {
    setAddress(null)
    setNetwork(null)
    setBalance(null)
  }

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900">Web3 Wallet</h3>
        {address ? (
          <button type="button" onClick={disconnect} className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200">Disconnect</button>
        ) : (
          <button type="button" onClick={connect} disabled={connecting} className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90">
            {connecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
        )}
      </div>
      {address ? (
        <div className="space-y-2 text-sm text-gray-700">
          <div className="flex items-center justify-between"><span>Address</span><span className="font-mono">{address}</span></div>
          <div className="flex items-center justify-between"><span>Network</span><span className="font-mono">{network}</span></div>
          <div className="flex items-center justify-between"><span>Balance</span><span className="font-mono">{balance} ETH</span></div>
        </div>
      ) : (
        <p className="text-gray-600">Connect your wallet to view network, address, and balance.</p>
      )}
    </div>
  )
}
