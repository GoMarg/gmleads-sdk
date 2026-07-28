import type { GmLeadsConfig, GmLeadsInstance } from './types';
import { eventEmitter } from './events';

const WIDGET_URL = 'https://gmleads.com/widget.js';
let instance: GmLeadsInstance | null = null;
let instanceTeardown: (() => void) | null = null;

export function init(config: GmLeadsConfig): void {
  if (instance) {
    if (instance.config.key === config.key) return;
    destroy();
  }

  const { inst, teardown } = createInstance(config);
  instance = inst;
  instanceTeardown = teardown;
  instance.init(config);
}

export function identify(data: { email?: string; company?: string }): void {
  eventEmitter.emit('identify', data);
}

export function track(event: string, data?: Record<string, unknown>): void {
  eventEmitter.emit('track', { event, data });
}

export function on<K extends keyof import('./types').GmLeadsEvents>(
  event: K,
  callback: import('./types').GmLeadsEvents[K]
): void {
  eventEmitter.on(event, callback);
}

export function off<K extends keyof import('./types').GmLeadsEvents>(
  event: K,
  callback: import('./types').GmLeadsEvents[K]
): void {
  eventEmitter.off(event, callback);
}

export function destroy(): void {
  if (instance) {
    // Clear instance BEFORE teardown to prevent circular calls
    instance = null;
    const td = instanceTeardown;
    instanceTeardown = null;
    if (td) td();
  }
}

export const version = '2.1.0';

function createInstance(config: GmLeadsConfig): { inst: GmLeadsInstance; teardown: () => void } {
  // Internal teardown that never calls module-level destroy()
  const teardown = () => {
    if (typeof window !== 'undefined' && window.GmLeads) {
      try {
        window.GmLeads.destroy();
      } catch {
        // Ignore errors during widget teardown
      }
    }
  };

  const inst: GmLeadsInstance = {
    get config() { return config; },
    init: (cfg: GmLeadsConfig) => {
      if (!window.GmLeads) {
        const script = document.createElement('script');
        script.src = WIDGET_URL;
        script.setAttribute('data-key', cfg.key);
        if (cfg.accentColor) script.setAttribute('data-accent-color', cfg.accentColor);
        script.async = true;
        document.head.appendChild(script);
      } else {
        window.GmLeads.init({ key: cfg.key, accentColor: cfg.accentColor });
      }
    },
    identify,
    track,
    on,
    off,
    destroy,
    version,
  };

  return { inst, teardown };
}

declare global {
  interface Window {
    GmLeads?: {
      init: (config: GmLeadsConfig) => void;
      destroy: () => void;
      version: string;
    };
  }
}