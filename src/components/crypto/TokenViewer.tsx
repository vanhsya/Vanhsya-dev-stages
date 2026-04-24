'use client'

import { useState } from 'react'

declare global {
  interface Window { ethereum?: any }
}

const erc20Abi = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function balanceOf(address owner) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)'
]

export default function TokenViewer() {
  const [tokenAddress, setTokenAddress] = useState('')
  const [info, setInfo] = useState<{ name: string; symbol: string; decimals: number } | null>(null)
  const [balance, setBalance] = useState<string | null>(null)
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const [busy, setBusy] = useState(false)

  const load = async () => {
    if (!window.ethereum || !tokenAddress) return
    setBusy(true)
    try {
      const { ethers } = await import('ethers')
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const addr = await signer.getAddress()
      const contract = new ethers.Contract(tokenAddress, erc20Abi, provider)
      const name = await contract.name()
      const symbol = await contract.symbol()
      const decimals = await contract.decimals()
      setInfo({ name, symbol, decimals })
      const rawBal = await contract.balanceOf(addr)
      const scaled = ethers.formatUnits(rawBal, decimals)
      setBalance(scaled)
    } catch {
    } finally {
      setBusy(false)
    }
  }

  const transfer = async () => {
    if (!window.ethereum || !tokenAddress || !to || !amount || !info) return
    setBusy(true)
    try {
      const { ethers } = await import('ethers')
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const contract = new ethers.Contract(tokenAddress, erc20Abi, signer)
      const value = ethers.parseUnits(amount, info.decimals)
      const tx = await contract.transfer(to, value)
      await tx.wait()
      await load()
    } catch {
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900">ERC‑20 Token</h3>
        <p className="text-sm text-gray-600">Enter token address to view balance and transfer</p>
      </div>
      <div className="space-y-3">
        <input value={tokenAddress} onChange={(e) => setTokenAddress(e.target.value)} placeholder="0x... token address" className="w-full px-4 py-2 border border-gray-300 rounded-xl" />
        <button onClick={load} disabled={busy || !tokenAddress} className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white disabled:opacity-60">Load</button>
        {info && (
          <div className="text-sm text-gray-700 space-y-1">
            <div className="flex items-center justify-between"><span>Name</span><span className="font-mono">{info.name}</span></div>
            <div className="flex items-center justify-between"><span>Symbol</span><span className="font-mono">{info.symbol}</span></div>
            <div className="flex items-center justify-between"><span>Balance</span><span className="font-mono">{balance} {info.symbol}</span></div>
          </div>
        )}
        <div className="grid grid-cols-1 gap-2">
          <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="Recipient address" className="w-full px-4 py-2 border border-gray-300 rounded-xl" />
          <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount" className="w-full px-4 py-2 border border-gray-300 rounded-xl" />
          <button onClick={transfer} disabled={busy || !info} className="px-4 py-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white disabled:opacity-60">Transfer</button>
        </div>
      </div>
    </div>
  )
}