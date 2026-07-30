/**
 * GmLeads SDK - TypeScript Verification
 *
 * This file imports every public API from @gomarg/sdk using the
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

// ─── API Usage Verification ────────────────────────────────────────────────

// ✅ init()
init(config);
init({ key: 'gml_minimal_key' }); // minimal config

// ✅ version
const v: string = version;
console.log('SDK version:', v);

// ✅ destroy()
destroy();

// ✅ GmLeads namespace object
GmLeads.init(config);
const vNamespace: string = GmLeads.version;
console.log('Namespace version:', vNamespace);

// Suppress unused variable warnings for type-only declarations
void instanceShape;
void leadData;
void visitorData;
void scoreData;
void leadHandler;
void visitorHandler;
void scoreHandler;