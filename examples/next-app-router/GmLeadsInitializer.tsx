'use client';

/**
 * GmLeads SDK - Next.js App Router Example
 * 
 * Client component that initializes the SDK.
 * Must be 'use client' since we use useEffect.
 */
import { useEffect } from 'react';
import { init, track, identify, on, off, destroy, version } from '@gmleads/sdk';
import type { GmLeadsConfig, LeadData } from '@gmleads/sdk';

const sdkConfig: GmLeadsConfig = {
  key: 'gml_test_key_12345',
  accentColor: '#7C3AED',
};

export function GmLeadsInitializer() {
  useEffect(() => {
    // Initialize SDK
    init(sdkConfig);

    // Track initial page view
    track('page_view', { path: window.location.pathname });

    // Listen for leads
    const handleLead = (data: LeadData) => {
      console.log('Lead captured:', data.company, data.icpScore);
    };
    on('lead', handleLead);

    return () => {
      off('lead', handleLead);
      destroy();
    };
  }, []);

  return null;
}

// Usage in layout.tsx:
// <GmLeadsInitializer />
export { version };
