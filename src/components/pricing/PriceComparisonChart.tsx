'use client';

import React from 'react';

interface Row {
  feature: string;
  free: boolean;
  standard: boolean;
  vip: boolean;
  enterprise: boolean;
}

interface PriceComparisonChartProps {
  rows: Row[];
}

export const PriceComparisonChart: React.FC<PriceComparisonChartProps> = ({ rows }) => {
  const tick = (v: boolean) => (
    <span className={v ? 'text-green-600' : 'text-gray-300'}>{v ? '✓' : '—'}</span>
  );

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-gray-50 text-gray-700">
            <th className="p-3 text-left">Feature</th>
            <th className="p-3">Free</th>
            <th className="p-3">Standard</th>
            <th className="p-3">VIP</th>
            <th className="p-3">Enterprise</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 ? 'bg-white' : 'bg-gray-50'}>
              <td className="p-3 text-gray-900">{r.feature}</td>
              <td className="p-3 text-center">{tick(r.free)}</td>
              <td className="p-3 text-center">{tick(r.standard)}</td>
              <td className="p-3 text-center">{tick(r.vip)}</td>
              <td className="p-3 text-center">{tick(r.enterprise)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

