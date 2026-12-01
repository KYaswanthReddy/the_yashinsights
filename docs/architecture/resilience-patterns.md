# Resilience, Messaging & State Architecture Patterns

## Implemented Patterns

1. **Circuit Breaker (`src/utils/circuitBreaker.ts`)**: Prevents cascading failures by transitioning between `CLOSED`, `OPEN`, and `HALF_OPEN` states based on failure thresholds and cooldown windows.
2. **Typed Event Bus (`src/utils/eventBus.ts`)**: Decouples UI components from service emitters via strongly typed publish/subscribe channels.
3. **Observable Store (`src/state/store.ts`)**: Enforces unidirectional state mutations with immutable snapshots and reactive subscriptions.
4. **Client Router (`src/router/router.ts`)**: Coordinates route resolution and access guards without tight coupling to view components.
