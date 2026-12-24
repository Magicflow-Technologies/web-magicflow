export type PillarId = 'operacion' | 'ia-whatsapp' | 'desarrollo-web';

export interface SolutionDeliverable {
  title: string;
  description: string;
  tag: string;
}

export interface SolutionPillar {
  id: PillarId;
  number: '01' | '02' | '03';
  shortTitle: string;
  title: string;
  cardSummary?: string;
  summary: string;
  accent: 'cyan' | 'violet' | 'emerald';
  timeline: string;
  timelineLabel?: string;
  downtime: string;
  downtimeLabel?: string;
  downtimeIcon?: 'layers' | 'shield';
  roiEstimate: string;
  roiLabel?: string;
  capabilities: SolutionDeliverable[];
  integrations: string[];
  outcomes: string[];
}

export interface ArchitectureLayer {
  id: string;
  step: string;
  name: string;
  subtitle: string;
  accent: 'cyan' | 'violet' | 'sky';
  protocols: string[];
  components: string[];
  description: string;
  securityControl: string;
  latencyTarget: string;
}

export interface CaseMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  vertical: string;
  clientLabel: string;
  title: string;
  pillar: PillarId;
  pillarLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  architectureUsed: string[];
  metrics: CaseMetric[];
  timeframe: string;
}

export interface DiagnosticSubmission {
  currentStack: string[];
  selectedPillars: PillarId[];
  teamSize: string;
  urgency: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  notes: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
