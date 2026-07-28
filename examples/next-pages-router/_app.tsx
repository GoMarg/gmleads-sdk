/**
 * GmLeads SDK - Next.js Pages Router Example
 *
 * In pages router, _app.tsx is the ideal place to initialize the SDK
 * so it's available on all pages.
 */
import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { init, track, identify, on, off, destroy, version } from '@gmleads/sdk';
import type { GmLeadsConfig, LeadData, VisitorData } from '@gmleads/sdk';

const sdkConfig: GmLeadsConfig = {
  key: 'gml_test_key_12345',
};

export default function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Initialize SDK once
    init(sdkConfig);

    // Identify user (e.g. after login)
    identify({ email: 'user@example.com', company: 'Acme Corp' });

    // Track a page view
    track('page_view', { path: '/' });

    const handleLead = (data: LeadData) => {
      console.log('New lead from Pages Router:', data.company);
    };

    const handleVisitor = (data: VisitorData) => {
      console.log('Visitor on page:', data.page);
    };

    on('lead', handleLead);
    on('visitor', handleVisitor);

    return () => {
      off('lead', handleLead);
      off('visitor', handleVisitor);
      destroy();
    };
  }, []);

  return <Component {...pageProps} />;
}

// SDK version available for display
export { version };
