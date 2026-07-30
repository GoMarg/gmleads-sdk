import { init, destroy, version } from './browser';

export { init, destroy, version } from './browser';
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
 * import { GmLeads } from '@gomarg/sdk';
 * GmLeads.init({ key: 'gml_...' });
 */
export const GmLeads = {
  init,
  destroy,
  get version() { return version; },
} as const;