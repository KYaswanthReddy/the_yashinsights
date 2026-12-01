export type EventHandler<T = unknown> = (payload: T) => void;

export class EventBus<Events extends Record<string, unknown>> {
  private listeners = new Map<keyof Events, Set<EventHandler<any>>>();

  subscribe<K extends keyof Events>(event: K, handler: EventHandler<Events[K]>): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(handler);
    return () => this.unsubscribe(event, handler);
  }

  unsubscribe<K extends keyof Events>(event: K, handler: EventHandler<Events[K]>): void {
    this.listeners.get(event)?.delete(handler);
  }

  publish<K extends keyof Events>(event: K, payload: Events[K]): void {
    const handlers = this.listeners.get(event);
    if (!handlers) return;
    handlers.forEach((handler) => handler(payload));
  }
}

export interface PortfolioEvents {
  [key: string]: unknown;
  'project:selected': { slug: string };
  'filter:changed': { category: string; query: string };
  'theme:toggled': { mode: 'dark' | 'light' };
}

export const portfolioBus = new EventBus<PortfolioEvents>();
