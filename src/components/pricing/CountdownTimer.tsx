"use client";
import React, { useEffect, useState } from 'react';

export function CountdownTimer({ endsAt }: { endsAt: string }) {
  const [remaining, setRemaining] = useState<number>(() => new Date(endsAt).getTime() - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(new Date(endsAt).getTime() - Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [endsAt]);

  if (remaining <= 0) {
    return <span className="text-red-600 font-semibold">Expired</span>;
  }

  const seconds = Math.floor(remaining / 1000) % 60;
  const minutes = Math.floor(remaining / (1000 * 60)) % 60;
  const hours = Math.floor(remaining / (1000 * 60 * 60)) % 24;
  const days = Math.floor(remaining / (1000 * 60 * 60 * 24));

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="inline-flex items-center rounded bg-yellow-100 text-yellow-800 px-2 py-1">Limited time</span>
      <span className="font-mono">{days}d {hours}h {minutes}m {seconds}s</span>
    </div>
  );
}

