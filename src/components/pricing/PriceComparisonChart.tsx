"use client";
import React from 'react';

type ComparisonRow = {
  feature: string;
  free?: boolean;
  standard?: boolean;
  vip?: boolean;
  enterprise?: boolean;
};

export function PriceComparisonChart({ rows }: { rows: ComparisonRow[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border bg-white dark:bg-gray-900">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-gray-50 dark:bg-gray-800">
            <th className="px-4 py-3 text-left">Feature</th>
            <th className="px-4 py-3 text-center">Free</th>
            <th className="px-4 py-3 text-center">Standard</th>
            <th className="px-4 py-3 text-center">VIP</th>
            <th className="px-4 py-3 text-center">Enterprise</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t">
              <td className="px-4 py-3">{r.feature}</td>
              {[r.free, r.standard, r.vip, r.enterprise].map((v, j) => (
                <td key={j} className="px-4 py-3 text-center">
                  {v ? (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-700">✓</span>
                  ) : (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-700">✕</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

