"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  title?: string;
  category?: string;
};

type ApiResponse = {
  success: boolean;
  lastUpdated: number;
  images: GalleryImage[];
};

type Props = {
  pollIntervalMs?: number;
  className?: string;
};

export function RealTimeImageGallery({ pollIntervalMs = 10000, className }: Props) {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const prefersReducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const fetchImages = useCallback(async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    try {
      setError(null);
      const res = await fetch('/api/realtime-images', { signal: controller.signal, cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: ApiResponse = await res.json();
      if (json?.success) {
        setImages((prev) => {
          // If images changed in length or ids, keep current index within bounds
          const next = json.images || [];
          if (next.length === 0) return [];
          if (index >= next.length) setIndex(0);
          return next;
        });
        setLastUpdated(json.lastUpdated);
      } else {
        throw new Error('Invalid response');
      }
    } catch (e: any) {
      if (e?.name === 'AbortError') return;
      setError(e?.message || 'Failed to load images');
    } finally {
      setLoading(false);
    }
  }, [index]);

  useEffect(() => {
    fetchImages();
    timerRef.current = setInterval(fetchImages, pollIntervalMs);
    return () => {
      controllerRef.current?.abort();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [fetchImages, pollIntervalMs]);

  // Autoplay advance
  useEffect(() => {
    if (images.length <= 1) return;
    if (autoplayRef.current) clearTimeout(autoplayRef.current);
    autoplayRef.current = setTimeout(() => setIndex((i) => (i + 1) % images.length), prefersReducedMotion ? 8000 : 5000);
    return () => {
      if (autoplayRef.current) clearTimeout(autoplayRef.current);
    };
  }, [images, index, prefersReducedMotion]);

  // Touch/drag for swipe
  const touchStartX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) {
      setIndex((i) => (dx > 0 ? (i - 1 + images.length) % images.length : (i + 1) % images.length));
    }
    touchStartX.current = null;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + images.length) % images.length);
    if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length);
  };

  return (
    <section className={className} aria-label="Live image gallery">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Live Gallery</h2>
        <div className="text-xs text-gray-500 dark:text-gray-400">{lastUpdated ? `Updated ${new Date(lastUpdated).toLocaleTimeString()}` : 'Loading…'}</div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="mt-4 h-56 sm:h-72 md:h-80 lg:h-96 w-full animate-pulse rounded-xl bg-gray-200/70 dark:bg-gray-800" aria-hidden />
      )}

      {/* Error state */}
      {error && (
        <div role="alert" className="mt-4 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-200">
          Failed to load images: {error}
        </div>
      )}

      {/* Gallery */}
      {images.length > 0 && (
        <div
          className="relative mt-4 select-none overflow-hidden rounded-xl"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onKeyDown={onKeyDown}
          tabIndex={0}
        >
          <div className="relative h-56 sm:h-72 md:h-80 lg:h-96 w-full">
            <AnimatePresence initial={false} custom={index}>
              {images.map((img, i) => (
                i === index && (
                  <motion.div
                    key={img.id}
                    className="absolute inset-0"
                    initial={{ opacity: 0.0, x: 20 }}
                    animate={{ opacity: 1.0, x: 0 }}
                    exit={{ opacity: 0.0, x: -20 }}
                    transition={{ duration: prefersReducedMotion ? 0.1 : 0.35, ease: 'easeOut' }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt || img.title || 'Gallery image'}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                      priority={index === 0}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className="object-cover"
                    />
                    {img.title && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-sm text-white">
                        {img.title}
                      </div>
                    )}
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="pointer-events-none absolute inset-x-0 bottom-2 flex items-center justify-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                className={`pointer-events-auto h-2 w-2 rounded-full transition ${i === index ? 'bg-white' : 'bg-white/40 hover:bg-white/70'}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>

          <div className="absolute inset-y-0 left-0 flex items-center">
            <button
              aria-label="Previous image"
              onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
              className="m-2 rounded-full bg-black/40 p-2 text-white backdrop-blur hover:bg-black/60"
            >
              ‹
            </button>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center">
            <button
              aria-label="Next image"
              onClick={() => setIndex((i) => (i + 1) % images.length)}
              className="m-2 rounded-full bg-black/40 p-2 text-white backdrop-blur hover:bg-black/60"
            >
              ›
            </button>
          </div>
        </div>
      )}

      {/* No-JS fallback: simple static images grid */}
      <noscript>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(images.length ? images : [
            { src: '/images/service1.jpg', alt: 'Service 1' },
            { src: '/images/service2.jpg', alt: 'Service 2' },
            { src: '/images/service3.jpg', alt: 'Service 3' },
          ]).slice(0, 6).map((img: any, i: number) => (
            <img key={i} src={img.src} alt={img.alt} className="h-24 w-full rounded object-cover" />
          ))}
        </div>
      </noscript>
    </section>
  );
}

