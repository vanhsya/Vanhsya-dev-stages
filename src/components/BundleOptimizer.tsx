'use client';

import { useEffect } from 'react';
import { logger } from '@/lib/services/logger';

interface BundleOptimizerProps {
  children: React.ReactNode;
}

export default function BundleOptimizer({ children }: BundleOptimizerProps) {
  useEffect(() => {
    // Preload critical resources
    const preloadCriticalResources = () => {
      // Preload fonts
      const fontLink = document.createElement('link');
      fontLink.rel = 'preload';
      fontLink.href = '/fonts/inter.woff2';
      fontLink.as = 'font';
      fontLink.type = 'font/woff2';
      fontLink.crossOrigin = 'anonymous';
      document.head.appendChild(fontLink);

      // Preload critical CSS
      const criticalCSS = document.createElement('link');
      criticalCSS.rel = 'preload';
      criticalCSS.href = '/_next/static/css/app.css';
      criticalCSS.as = 'style';
      document.head.appendChild(criticalCSS);
    };

    // Implement service worker for caching
    const registerServiceWorker = async () => {
      if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
        try {
          const registration = await navigator.serviceWorker.register('/sw.js');
          logger.info('Service worker registered', 'service-worker', { metadata: { scope: registration.scope } });
        } catch (registrationError) {
          logger.warn('Service worker registration failed', 'service-worker', { error: registrationError as Error });
        }
      }
    };

    // Optimize images with intersection observer
    const optimizeImages = () => {
      const images = document.querySelectorAll('img[data-src]');
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            img.src = img.dataset.src || '';
            img.classList.remove('lazy');
            observer.unobserve(img);
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));
    };

    // Prefetch next page resources
    const prefetchResources = () => {
      const links = document.querySelectorAll('a[href^="/"]');
      const linkObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const link = entry.target as HTMLAnchorElement;
            const prefetchLink = document.createElement('link');
            prefetchLink.rel = 'prefetch';
            prefetchLink.href = link.href;
            document.head.appendChild(prefetchLink);
          }
        });
      });

      links.forEach(link => linkObserver.observe(link));
    };

    // Initialize optimizations
    preloadCriticalResources();
    registerServiceWorker();
    optimizeImages();
    prefetchResources();

    // Cleanup function
    return () => {
      // Remove observers if needed
    };
  }, []);

  return <>{children}</>;
}
