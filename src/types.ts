export interface GmLeadsConfig {
  key: string;
  accentColor?: string;
  /** Override the built-in production widget URL (dev/staging only). */
  widgetUrl?: string;
}

export interface GmLeadsEvents {
  'lead': (data: LeadData) => void;
  'visitor': (data: VisitorData) => void;
  'score': (data: ScoreData) => void;
  'identify': (data: { email?: string; company?: string }) => void;
  'track': (data: { event: string; data?: Record<string, unknown> }) => void;
}

export interface LeadData {
  company: string;
  domain: string;
  icpScore: number;
  email?: string;
}

export interface VisitorData {
  ip?: string;
  page: string;
  duration: number;
}

export interface ScoreData {
  value: number;
  label: string;
}

export interface GmLeadsInstance {
  config: GmLeadsConfig;
  init: (config: GmLeadsConfig) => void;
  identify: (data: { email?: string; company?: string }) => void;
  track: (event: string, data?: Record<string, unknown>) => void;
  on: <K extends keyof GmLeadsEvents>(event: K, callback: GmLeadsEvents[K]) => void;
  off: <K extends keyof GmLeadsEvents>(event: K, callback: GmLeadsEvents[K]) => void;
  destroy: () => void;
  version: string;
}
