import React, { useEffect, useRef } from 'react';
import type { GmLeadsConfig } from './types';
import { init, destroy, version } from './browser';

export { version };

export interface GmLeadsProviderProps {
  children: React.ReactNode;
  config?: GmLeadsConfig;
}

export function GmLeadsProvider({ children, config }: GmLeadsProviderProps) {
  const initialized = useRef(false);

  useEffect(() => {
    if (config && !initialized.current) {
      initialized.current = true;
      init(config);
    }

    return () => {
      if (initialized.current) {
        destroy();
        initialized.current = false;
      }
    };
  }, [config]);

  return <>{children}</>;
}

export interface GmLeadsScriptProps {
  key: string;
  accentColor?: string;
}

export function GmLeadsScript({ key, accentColor }: GmLeadsScriptProps) {
  useEffect(() => {
    init({ key, accentColor });
    return () => destroy();
  }, [key, accentColor]);

  return null;
}