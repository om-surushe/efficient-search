/**
 * Simple in-memory cache for search results
 */

import type { CacheEntry, SearchCacheKey, SearchResults } from '../types/index.js';

export class SearchCache {
  private cache: Map<string, CacheEntry>;
  private ttlMs: number;
  private maxSize: number;

  constructor(ttlMinutes: number = 60, maxSize: number = 100) {
    this.cache = new Map();
    this.ttlMs = ttlMinutes * 60 * 1000;
    this.maxSize = maxSize;
  }

  get(search: SearchCacheKey): SearchResults | null {
    const key = this.key(search);
    const entry = this.cache.get(key);

    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return { ...entry.results, cached: true };
  }

  set(search: SearchCacheKey, results: SearchResults): void {
    const key = this.key(search);

    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) this.cache.delete(firstKey);
    }

    const now = Date.now();
    this.cache.set(key, {
      query: this.normalizeQuery(search.query),
      results,
      timestamp: now,
      expiresAt: now + this.ttlMs,
    });
  }

  clear(): void {
    this.cache.clear();
  }

  getStats(): { size: number; maxSize: number; ttlMinutes: number } {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      ttlMinutes: this.ttlMs / (60 * 1000),
    };
  }

  private key(search: SearchCacheKey): string {
    return JSON.stringify({
      query: this.normalizeQuery(search.query),
      num: search.num,
      safe: search.safe ?? null,
      gl: search.gl?.toLowerCase() ?? null,
      lr: search.lr?.toLowerCase() ?? null,
    });
  }

  private normalizeQuery(query: string): string {
    return query.toLowerCase().trim().replace(/\s+/g, ' ');
  }
}
