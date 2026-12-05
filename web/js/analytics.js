export class ClientAnalytics {
  constructor() {
    this.events = [];
  }

  track(name, metadata = {}) {
    this.events.push({
      name,
      metadata,
      timestamp: new Date().toISOString(),
    });
  }

  getSummary() {
    return {
      totalEvents: this.events.length,
      recent: this.events.slice(-5),
    };
  }
}

export const clientAnalytics = new ClientAnalytics();
