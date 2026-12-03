export class BrowserLRUCache {
  constructor(capacity = 50, ttlSeconds = 300) {
    this.capacity = capacity;
    this.ttlMs = ttlSeconds * 1000;
    this.store = new Map();
    this.hits = 0;
    this.misses = 0;
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) {
      this.misses += 1;
      return undefined;
    }
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      this.misses += 1;
      return undefined;
    }
    this.store.delete(key);
    this.store.set(key, entry);
    this.hits += 1;
    return entry.value;
  }

  set(key, value) {
    if (this.store.has(key)) {
      this.store.delete(key);
    } else if (this.store.size >= this.capacity) {
      const oldest = this.store.keys().next().value;
      if (oldest !== undefined) this.store.delete(oldest);
    }
    this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }

  getHitRate() {
    const total = this.hits + this.misses;
    return total === 0 ? 100 : Math.round((this.hits / total) * 100);
  }
}

export const dataCache = new BrowserLRUCache(30, 300);

export async function fetchCachedJson(url) {
  const cached = dataCache.get(url);
  if (cached) return cached;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  const data = await res.json();
  dataCache.set(url, data);
  return data;
}
