# Interactive Widgets & Navigation Architecture

## Capacity Estimator (`web/js/estimator.js`)
Models origin QPS, egress bandwidth, estimated p95 latency, and minimum origin node count from slider inputs (`rps`, `cacheHitPct`, `payloadKb`).

## ScrollSpy & Command Palette
- **`web/js/scrollspy.js`**: Tracks section visibility via `IntersectionObserver` to highlight active header links without scroll-listener layout thrashing.
- **`web/js/commandPalette.js`**: Provides instant `Ctrl/Cmd+K` section filtering and keyboard dismissal.
