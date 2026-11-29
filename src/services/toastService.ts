export interface Toast {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  durationMs: number;
}

export class ToastService {
  private toasts: Toast[] = [];

  show(message: string, type: Toast['type'] = 'info', durationMs: number = 3000): Toast {
    const toast: Toast = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      message,
      durationMs,
    };
    this.toasts.push(toast);
    setTimeout(() => this.remove(toast.id), durationMs);
    return toast;
  }

  remove(id: string): void {
    this.toasts = this.toasts.filter((t) => t.id !== id);
  }

  getActiveToasts(): Toast[] {
    return [...this.toasts];
  }
}

export const toastService = new ToastService();
