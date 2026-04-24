"use client";
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Prize = {
  description: string;
  discount?: number;
  rewardCode: string;
  kind: 'discount' | 'benefit';
};

type Props = {
  voucherId?: string;
  onRevealed?: (prize: Prize, voucherId: string) => void;
};

export default function ScratchCard({ voucherId, onRevealed }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isScratched, setIsScratched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [prize, setPrize] = useState<Prize | null>(null);
  const [currentVoucherId, setCurrentVoucherId] = useState<string>(voucherId || '');

  useEffect(() => {
    async function issue() {
      setLoading(true);
      const res = await fetch('/api/vouchers/issue', { method: 'POST' });
      const data = await res.json();
      const v = data.voucher;
      setCurrentVoucherId(v.id);
      setPrize({
        description: v.prize.description,
        discount: v.prize.discount,
        rewardCode: v.prize.rewardCode,
        kind: v.prize.kind
      });
      setLoading(false);
    }
    issue();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw overlay to scratch
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    ctx.fillStyle = '#b0b7c3';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#d1d5db';
    ctx.fillRect(10, 10, canvas.width - 20, canvas.height - 20);
    ctx.fillStyle = '#6b7280';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Scratch to reveal your prize!', 20, 40);

    let scratching = false;
    const scratch = (x: number, y: number) => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2, true);
      ctx.fill();
    };

    const handler = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      let x: number, y: number;
      
      if ('touches' in e && e.touches && e.touches.length > 0) {
        x = e.touches[0].clientX - rect.left;
        y = e.touches[0].clientY - rect.top;
      } else if ('changedTouches' in e && e.changedTouches && e.changedTouches.length > 0) {
        x = e.changedTouches[0].clientX - rect.left;
        y = e.changedTouches[0].clientY - rect.top;
      } else if ('clientX' in e) {
        x = e.clientX - rect.left;
        y = e.clientY - rect.top;
      } else {
        return; // No valid touch/mouse data
      }
      
      scratch(x, y);
    };

    const down = () => { scratching = true; };
    const up = () => { scratching = false; setIsScratched(true); };

    canvas.addEventListener('mousedown', down);
    canvas.addEventListener('mouseup', up);
    canvas.addEventListener('mousemove', (e) => scratching && handler(e));
    canvas.addEventListener('touchstart', down);
    canvas.addEventListener('touchend', up);
    canvas.addEventListener('touchmove', (e) => scratching && handler(e));

    return () => {
      canvas.removeEventListener('mousedown', down);
      canvas.removeEventListener('mouseup', up);
      canvas.removeEventListener('mousemove', (e) => scratching && handler(e));
      canvas.removeEventListener('touchstart', down);
      canvas.removeEventListener('touchend', up);
      canvas.removeEventListener('touchmove', (e) => scratching && handler(e));
    };
  }, [canvasRef]);

  const redeem = async () => {
    if (!currentVoucherId) return;
    const res = await fetch('/api/vouchers/redeem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: currentVoucherId })
    });
    const data = await res.json();
    if (data.success && prize && onRevealed) onRevealed(prize, currentVoucherId);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-purple-600 text-white rounded-t-lg p-4">
        <h2 className="text-lg font-semibold">Scratch & Win Migration Voucher</h2>
        <p className="text-sm">Match code and claim your reward</p>
      </div>
      <div className="relative border rounded-b-lg p-4 bg-white">
        <div className="h-48 flex items-center justify-center">
          {prize && (
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-700">{prize.description}</p>
              {prize.discount ? (
                <p className="mt-2 text-gray-700">Your discount: {prize.discount}%</p>
              ) : (
                <p className="mt-2 text-gray-700">Reward: {prize.kind}</p>
              )}
              <p className="mt-2 font-mono text-sm text-gray-500">Code: {prize.rewardCode}</p>
            </div>
          )}
          {!prize && <p className="text-gray-500">Preparing your card...</p>}
        </div>
        {/* Scratch overlay */}
        <AnimatePresence>
          {!isScratched && (
            <motion.canvas
              ref={canvasRef}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 w-full h-full rounded-b-lg"
            />
          )}
        </AnimatePresence>

        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={redeem}
            disabled={!isScratched || loading}
            className="px-4 py-2 bg-purple-600 text-white rounded disabled:opacity-50"
          >
            Claim Offer
          </button>
          <div className="text-xs text-gray-500">
            <p>Terms: One-time use, non-transferable. Expires in 7 days.</p>
            <p>Applies to eligible migration services only.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

