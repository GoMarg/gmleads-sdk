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
  destroy: () => void;
  version: string;
}