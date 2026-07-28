/**
 * GmLeads SDK - TypeScript Verification
 *
 * This file imports every public API from @gmleads/sdk using the
 * src files (via tsconfig paths), exercising all types end-to-end.
 *
 * Run: npx tsc --noEmit (from the gmleads-sdk/ root)
 * The root tsconfig.json already includes this file via src/**
 *
 * Alternative standalone run:
 *   npx tsc --noEmit --project tsconfig.verify.json
 */

// ✅ Named function imports — this is the actual documented public API
import {
  init,
  identify,
  track,
  on,
  off,
  destroy,
  version,
  GmLeads,
} from './src/index';

// ✅ Type imports
import type {
  GmLeadsConfig,
  GmLeadsEvents,
  GmLeadsInstance,
  LeadData,
  VisitorData,
  ScoreData,
} from './src/types';

// ─── Type Assertions ───────────────────────────────────────────────────────

// GmLeadsConfig — verify all fields
const config: GmLeadsConfig = {
  key: 'gml_test_key_12345',
  accentColor: '#7C3AED', // optional field
};

// LeadData
const leadData: LeadData = {
  company: 'Acme Corp',
  domain: 'acme.com',
  icpScore: 85,
  email: 'contact@acme.com', // optional
};

// VisitorData
const visitorData: VisitorData = {
  page: '/pricing',
  duration: 120,
  ip: '127.0.0.1', // optional
};

// ScoreData
const scoreData: ScoreData = {
  value: 90,
  label: 'High Intent',
};

// GmLeadsInstance — verify the full interface shape
const instanceShape: GmLeadsInstance = {
  config,
  init,
  identify,
  track,
  on,
  off,
  destroy,
  version,
};

// GmLeadsEvents — typed event handlers for all event types
const leadHandler: GmLeadsEvents['lead'] = (data: LeadData) => {
  console.log(data.company, data.domain, data.icpScore, data.email);
};

const visitorHandler: GmLeadsEvents['visitor'] = (data: VisitorData) => {
  console.log(data.page, data.duration, data.ip);
};

const scoreHandler: GmLeadsEvents['score'] = (data: ScoreData) => {
  console.log(data.value, data.label);
};

const identifyHandler: GmLeadsEvents['identify'] = (data: { email?: string; company?: string }) => {
  console.log(data.email, data.company);
};

const trackHandler: GmLeadsEvents['track'] = (data: { event: string; data?: Record<string, unknown> }) => {
  console.log(data.event, data.data);
};

// ─── API Usage Verification ────────────────────────────────────────────────

// ✅ init()
init(config);
init({ key: 'gml_minimal_key' }); // minimal config

// ✅ identify()
identify({ email: 'user@example.com', company: 'Example Inc' });
identify({}); // all optional — should compile

// ✅ track()
track('button_click');
track('form_submit', { formId: 'contact', source: 'homepage' });

// ✅ on() with every event type
on('lead', leadHandler);
on('visitor', visitorHandler);
on('score', scoreHandler);
on('identify', identifyHandler);
on('track', trackHandler);

// ✅ off() with every event type
off('lead', leadHandler);
off('visitor', visitorHandler);
off('score', scoreHandler);
off('identify', identifyHandler);
off('track', trackHandler);

// ✅ version
const v: string = version;
console.log('SDK version:', v);

// ✅ destroy()
destroy();

// ✅ GmLeads namespace object
GmLeads.init(config);
GmLeads.track('namespace_test');
const vNamespace: string = GmLeads.version;
console.log('Namespace version:', vNamespace);

// Suppress unused variable warnings for type-only declarations
void instanceShape;
void leadData;
void visitorData;
void scoreData;
