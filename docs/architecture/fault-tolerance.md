# Fault Tolerance & Retry Architecture

## Retry Policy (`src/utils/retryPolicy.ts`)
- **Exponential Backoff**: Doubles retry intervals (`baseDelayMs * 2^attempt`) capped at `maxDelayMs` to prevent overwhelming recovering downstream services.
- **Equal Jitter**: Applies randomized dampening (`[0.5, 1.0)`) so concurrent clients do not synchronize retries (thundering herd mitigation).
- **Composable Resilience**: Pairs with `CircuitBreaker` (`src/utils/circuitBreaker.ts`) so open circuits fail fast instead of burning retry budgets.
