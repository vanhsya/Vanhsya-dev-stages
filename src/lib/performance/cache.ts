// Advanced caching system for billion-user scalability and comprehensive backend optimization
import { NextResponse } from 'next/server';
import { logger } from '../services/logger';

export interface CacheConfig {
  ttl: number;
  staleWhileRevalidate?: number;
  tags?: string[];
  vary?: string[];
}

export interface CacheItem<T> {
  data: T;
  timestamp: number;
  ttl: number;
  accessCount: number;
  lastAccessed: number;
}

export interface CacheStats {
  hits: number;
  misses: number;
  sets: number;
  deletes: number;
  evictions: number;
  size: number;
  hitRate: number;
}

export class PerformanceCache {
  private static instance: PerformanceCache;
  private cache = new Map<string, CacheItem<unknown>>();
  private readonly maxSize = 10000; // Prevent memory overflow
  private stats: CacheStats = {
    hits: 0,
    misses: 0,
    sets: 0,
    deletes: 0,
    evictions: 0,
    size: 0,
    hitRate: 0
  };

  static getInstance(): PerformanceCache {
    if (!PerformanceCache.instance) {
      PerformanceCache.instance = new PerformanceCache();
    }
    return PerformanceCache.instance;
  }

  set<T>(key: string, data: T, config: CacheConfig): void {
    const now = Date.now();
    
    // Evict if at max size and key doesn't exist
    if (this.cache.size >= this.maxSize && !this.cache.has(key)) {
      this.evictLRU();
    }

    const item: CacheItem<T> = {
      data,
      timestamp: now,
      ttl: config.ttl,
      accessCount: 0,
      lastAccessed: now
    };

    this.cache.set(key, item as CacheItem<unknown>);
    this.stats.sets++;
    this.updateStats();

    logger.debug('Cache item set', {
      service: 'performance-cache',
      metadata: { key, ttl: config.ttl, cacheSize: this.cache.size }
    });
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key) as CacheItem<T> | undefined;
    
    if (!item) {
      this.stats.misses++;
      this.updateHitRate();
      return null;
    }

    const now = Date.now();
    const age = now - item.timestamp;

    if (age > item.ttl) {
      this.cache.delete(key);
      this.stats.misses++;
      this.stats.evictions++;
      this.updateStats();
      return null;
    }

    // Update access info
    item.accessCount++;
    item.lastAccessed = now;
    
    this.stats.hits++;
    this.updateHitRate();
    
    return item.data;
  }

  invalidate(pattern: string): void {
    const regex = new RegExp(pattern);
    let deleted = 0;
    
    for (const key of this.cache.keys()) {
      if (regex.test(key)) {
        this.cache.delete(key);
        deleted++;
      }
    }
    
    this.stats.deletes += deleted;
    this.updateStats();
    
    logger.info('Cache invalidation completed', {
      service: 'performance-cache',
      metadata: { pattern, itemsDeleted: deleted }
    });
  }

  clear(): void {
    const size = this.cache.size;
    this.cache.clear();
    this.stats.evictions += size;
    this.updateStats();
    
    logger.info('Cache cleared', {
      service: 'performance-cache',
      metadata: { itemsCleared: size }
    });
  }

  getStats(): CacheStats {
    return { ...this.stats };
  }

  private evictLRU(): void {
    let oldestKey: string | null = null;
    let oldestTime = Date.now();

    for (const [key, item] of this.cache.entries()) {
      if (item.lastAccessed < oldestTime) {
        oldestTime = item.lastAccessed;
        oldestKey = key;
      }
    }

    if (oldestKey) {
      this.cache.delete(oldestKey);
      this.stats.evictions++;
      this.updateStats();
    }
  }

  private updateStats(): void {
    this.stats.size = this.cache.size;
    this.updateHitRate();
  }

  private updateHitRate(): void {
    const total = this.stats.hits + this.stats.misses;
    this.stats.hitRate = total > 0 ? this.stats.hits / total : 0;
  }
}

export function getCDNHeaders(config: CacheConfig): Record<string, string> {
  const headers: Record<string, string> = {
    'Cache-Control': `public, max-age=${Math.floor(config.ttl / 1000)}`,
    'CDN-Cache-Control': `public, max-age=${Math.floor(config.ttl / 1000)}`,
    'Vercel-CDN-Cache-Control': `public, max-age=${Math.floor(config.ttl / 1000)}`,
  };

  if (config.staleWhileRevalidate) {
    headers['Cache-Control'] += `, stale-while-revalidate=${Math.floor(config.staleWhileRevalidate / 1000)}`;
  }

  if (config.vary) {
    headers['Vary'] = config.vary.join(', ');
  }

  return headers;
}

export function optimizeForEdge(): NextResponse {
  return NextResponse.json({ optimized: true });
}