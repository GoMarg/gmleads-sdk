/**
 * GmLeads React Example
 * Demonstrates importing and using @gmleads/sdk in a React application.
 */
import React, { useEffect } from 'react';
import {
  init,
  identify,
  track,
  on,
  off,
  destroy,
  version,
} from '@gmleads/sdk';
import type {
  GmLeadsConfig,
  GmLeadsEvents,
  GmLeadsInstance,
  LeadData,
  VisitorData,
  ScoreData,
} from '@gmleads/sdk';

// ✅ Verify all types resolve
const config: GmLeadsConfig = {
  key: 'gml_test_key_12345',
  accentColor: '#7C3AED',
};

// ✅ Verify event handler types
const leadHandler: GmLeadsEvents['lead'] = (data: LeadData) => {
  console.log('Lead:', data.company, data.domain, data.icpScore);
};

const visitorHandler: GmLeadsEvents['visitor'] = (data: VisitorData) => {
  console.log('Visitor:', data.page, data.duration);
};

const scoreHandler: GmLeadsEvents['score'] = (data: ScoreData) => {
  console.log('Score:', data.value, data.label);
};

// ✅ Verify GmLeadsInstance interface
const instanceCheck: Partial<GmLeadsInstance> = {
  version: '2.1.0',
};
console.log('Instance version check:', instanceCheck.version);

export function App() {
  useEffect(() => {
    // ✅ init()
    init(config);

    // ✅ identify()
    identify({ email: 'test@example.com', company: 'Acme Corp' });

    // ✅ track()
    track('page_view', { url: '/home' });

    // ✅ on()
    on('lead', leadHandler);
    on('visitor', visitorHandler);
    on('score', scoreHandler);

    return () => {
      // ✅ off()
      off('lead', leadHandler);
      off('visitor', visitorHandler);
      off('score', scoreHandler);

      // ✅ destroy()
      destroy();
    };
  }, []);

  // ✅ version
  return (
    <div>
      <p>GmLeads SDK v{version} loaded</p>
    </div>
  );
}

export default App;
