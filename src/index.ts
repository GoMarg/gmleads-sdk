import { init, identify, track, on, off, destroy, version } from './browser';

export { init, identify, track, on, off, destroy, version } from './browser';
export type {
  GmLeadsConfig,
  GmLeadsEvents,
  GmLeadsInstance,
  LeadData,
  VisitorData,
  ScoreData,
} from './types';

/**
 * GmLeads namespace object — provides a convenient dot-notation API.
 *
 * @example
 * import { GmLeads } from '@gmleads/sdk';
 * GmLeads.init({ key: 'gml_...' });
 * GmLeads.track('event');
 */
export const GmLeads = {
  init,
  identify,
  track,
  on,
  off,
  destroy,
  get version() { return version; },
} as const;