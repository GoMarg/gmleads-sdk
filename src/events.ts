type EventCallback<T> = (data: T) => void;

class EventEmitter {
  private listeners: Map<string, Set<EventCallback<unknown>>> = new Map();

  on<K extends keyof import('./types').GmLeadsEvents>(
    event: K,
    callback: import('./types').GmLeadsEvents[K]
  ): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback as EventCallback<unknown>);
  }

  off<K extends keyof import('./types').GmLeadsEvents>(
    event: K,
    callback: import('./types').GmLeadsEvents[K]
  ): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.delete(callback as EventCallback<unknown>);
    }
  }

  emit<K extends keyof import('./types').GmLeadsEvents>(
    event: K,
    data: Parameters<import('./types').GmLeadsEvents[K]>[0]
  ): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach((cb) => cb(data));
    }
  }
}

export const eventEmitter = new EventEmitter();