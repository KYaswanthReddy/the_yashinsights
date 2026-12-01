export type StateListener<S> = (state: S) => void;

export class Store<S extends object> {
  private state: S;
  private listeners = new Set<StateListener<S>>();

  constructor(initialState: S) {
    this.state = { ...initialState };
  }

  getState(): Readonly<S> {
    return Object.freeze({ ...this.state });
  }

  setState(updater: Partial<S> | ((prev: Readonly<S>) => Partial<S>)): void {
    const patch = typeof updater === 'function' ? updater(this.getState()) : updater;
    this.state = { ...this.state, ...patch };
    const snapshot = this.getState();
    this.listeners.forEach((listener) => listener(snapshot));
  }

  subscribe(listener: StateListener<S>): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

export interface PortfolioState {
  activeCategory: string;
  searchQuery: string;
  selectedProjectSlug: string | null;
  theme: 'dark' | 'light';
}

export const appStore = new Store<PortfolioState>({
  activeCategory: 'all',
  searchQuery: '',
  selectedProjectSlug: null,
  theme: 'dark',
});
