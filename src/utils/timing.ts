export function debounce<T extends (...args: any[]) => void>(fn: T, delayMs: number): (...args: Parameters<T>) => void {
  let timer: any;
  return function (...args: Parameters<T>) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delayMs);
  };
}

export function throttle<T extends (...args: any[]) => void>(fn: T, limitMs: number): (...args: Parameters<T>) => void {
  let lastRan = 0;
  return function (...args: Parameters<T>) {
    const now = Date.now();
    if (now - lastRan >= limitMs) {
      fn(...args);
      lastRan = now;
    }
  };
}
