export interface SymptomData {
  name: string;
  severity: number;
}

export interface TimelineEntry {
  date: string;
  event: string;
  type: 'onset' | 'change' | 'trigger' | 'visit';
}

export interface PatientInput {
  subjectiveText: string;
  symptoms: SymptomData[];
  timeline: TimelineEntry[];
  objectiveSummary: string;
  structuredFindings: {
    vitals?: {
      bp?: string;
      hr?: string;
      temp?: string;
      rr?: string;
      o2sat?: string;
    };
    labs?: {
      name: string;
      value: string;
      unit: string;
      reference: string;
    }[];
    imaging?: string;
  };
}

export interface ContradictionType {
  type: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  evidence: {
    subjective: string[];
    objective: string[];
  };
}

export interface BiasFlag {
  biasType: string;
  description: string;
  suggestion: string;
}

export interface AnalysisResult {
  contradictionScore: number;
  confidence: number;
  contradictionTypes: ContradictionType[];
  biasFlags: BiasFlag[];
  nextQuestions: string[];
  psychosomaticSignals: string[];
  explanations: string[];
  limitations: string[];
}

export interface DemoCase {
  id: string;
  title: string;
  description: string;
  data: PatientInput;
  expectedScore?: number;
}
