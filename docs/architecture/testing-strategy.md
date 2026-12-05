# Testing & Verification Strategy

## Zero-Dependency Browser Module Tests (`tests/*.test.mjs`)
- **`tests/webCache.test.mjs`**: Validates `BrowserLRUCache` capacity limits, LRU eviction order, and cache hit-rate calculations.
- **`tests/webContact.test.mjs`**: Validates `TokenBucketLimiter` burst exhaustion and `validateContactInput` edge cases.

## Running Checks Locally

```bash
npm run check
npm run test:web
```
