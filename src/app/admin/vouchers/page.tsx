"use client";
import { useEffect, useState } from 'react';

type Voucher = {
  id: string;
  issuedAt: string;
  expiresAt: string;
  status: 'active' | 'expired' | 'redeemed';
  redeemedCount: number;
  usageLimit: number;
  prize: { kind: 'discount' | 'benefit'; description: string; discount?: number; rewardCode: string };
};

export default function AdminVouchersPage() {
  const [vouchers, setVouchers] = useState<Voucher[]>([]);

  useEffect(() => {
    // Simple fetch from server-side store
    fetch('/api/admin/vouchers')
      .then(r => r.json())
      .then(data => {
        setVouchers(data.vouchers || []);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Voucher Dashboard</h1>
      <p className="text-sm text-gray-600 mb-6">Monitor offers and redemption rates</p>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="p-2">Voucher</th>
              <th className="p-2">Prize</th>
              <th className="p-2">Status</th>
              <th className="p-2">Redeemed</th>
              <th className="p-2">Expires</th>
            </tr>
          </thead>
          <tbody>
            {vouchers.map(v => (
              <tr key={v.id} className="border-b">
                <td className="p-2 font-mono">{v.id}</td>
                <td className="p-2">{v.prize.description} ({v.prize.rewardCode})</td>
                <td className="p-2">{v.status}</td>
                <td className="p-2">{v.redeemedCount}/{v.usageLimit}</td>
                <td className="p-2">{new Date(v.expiresAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

