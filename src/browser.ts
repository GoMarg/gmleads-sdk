import type { GmLeadsConfig, GmLeadsInstance } from './types';
import { eventEmitter } from './events';

// Production widget host — change this single constant when migrating to a
// custom domain (e.g. https://cdn.gomarg.com). The pages.dev URL is the
// live, deployed Cloudflare Pages endpoint verified to return HTTP 200.
const DEFAULT_WIDGET_HOST = 'https://gmleads-widget-production.pages.dev';
const DEFAULT_WIDGET_URL = `${DEFAULT_WIDGET_HOST}/widget.js`;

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

export const version = '2.1.1';

function createInstance(config: GmLeadsConfig): { inst: GmLeadsInstance; teardown: () => void } {
  const widgetUrl = config.widgetUrl ?? DEFAULT_WIDGET_URL;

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
        script.src = cfg.widgetUrl ?? widgetUrl;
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