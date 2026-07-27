export type TriageLevel = "EMERGENT" | "URGENT" | "SEMI-URGENT" | "NON-URGENT" | "UNKNOWN";

export interface SocratesState {
  age: string;
  sex: string;
  site: string;
  onset: string;
  character: string;
  radiation: string;
  associations: string;
  timing: string;
  exacerbatingRelieving: string;
  severity: string;
  pmh: string;
  medications: string;
  allergies: string;
}

export interface DifferentialDiagnosis {
  conditionName: string;
  percentage: number;
  support: string[];
  refute: string[];
  reference: string;
}

export interface ActionPlan {
  selfCare: string[];
  suggestedWorkup: string[];
  medicationsInfo: string[];
  thaiHealthcareContext: string;
  safetyNetting: string[];
}

export interface CDSSState {
  triageLevel: TriageLevel;
  triageExplanation: string;
  detectedRedFlags: string[];
  socrates: SocratesState;
  differentialDiagnosis: DifferentialDiagnosis[];
  actionPlan: ActionPlan;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
  cdssSnapshot?: CDSSState; // Keep a snapshot of the CDSS state at this turn
}
