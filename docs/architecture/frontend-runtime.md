# Browser Runtime & Static Server Architecture

## Client Modules (`web/js/`)
- `cache.js`: Bounded `BrowserLRUCache` with TTL expiration and hit-rate tracking.
- `theme.js`: Persistent light/dark mode controller backed by `localStorage`.
- `projects.js`: Debounced full-text search and category pill filtering over `projects.json`.
- `modal.js`: Accessible architecture inspector dialog with `Escape` and backdrop dismissal.
- `commandPalette.js`: `Ctrl/Cmd+K` quick-jump navigation modal.
- `telemetry.js`: Live uptime, request counter, and cache hit-rate status badges.
- `contact.js`: Client-side validation paired with a `TokenBucketLimiter`.

## Static Server (`server.mjs`)
- Zero-dependency Node HTTP server with path-traversal protection, `/healthz` readiness probe, and `SIGINT`/`SIGTERM` shutdown.
