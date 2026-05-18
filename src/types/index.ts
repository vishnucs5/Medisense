export type UserRole = 'asha' | 'doctor' | 'admin' | 'patient';

export type RiskLevel = 'low' | 'medium' | 'high';

export type DiseaseType = 'anaemia' | 'tb' | 'retinopathy' | 'malnutrition' | 'skin';

export type ScreeningStatus = 'pending' | 'reviewed' | 'referred' | 'completed';

export type ReferralStatus = 'pending' | 'notified' | 'arrived' | 'treated';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  village?: string;
  phc?: string;
  district?: string;
  language: string;
  screensToday?: number;
  pendingReferrals?: number;
}

export interface Patient {
  id: string;
  initials: string;
  abhaId: string;
  age: number;
  gender: 'M' | 'F' | 'Other';
  village: string;
  lastScreened: string;
  screenings: Screening[];
  referralStatus?: ReferralStatus;
  knownConditions?: string[];
}

export interface Screening {
  id: string;
  patientId: string;
  type: DiseaseType;
  date: string;
  riskLevel: RiskLevel;
  confidence: number;
  primaryLabel: string;
  metricValue?: string;
  metricUnit?: string;
  modelVersion: string;
  doctorVerified: boolean;
  doctorId?: string;
  gradcamUrl?: string;
  explanation: string;
  status: ScreeningStatus;
  processingTimeMs: number;
}

export interface PredictionResult {
  disease: DiseaseType;
  riskLevel: RiskLevel;
  primaryLabel: string;
  confidence: number;
  rawScores: number[];
  requiresHumanReview: boolean;
  modelVersion: string;
  processingTimeMs: number;
  explanationKey: string;
  metricValue?: string;
  metricUnit?: string;
}

export interface DistrictStats {
  district: string;
  totalScreenings: number;
  highRisk: number;
  referrals: number;
  activeAshaWorkers: number;
  weeklyTrend: number[];
  diseaseBreakdown: {
    anaemia: number;
    tb: number;
    retinopathy: number;
    malnutrition: number;
    skin: number;
  };
}

export interface AlertItem {
  id: string;
  type: 'outbreak' | 'high_risk' | 'model_update' | 'sync';
  severity: 'amber' | 'red' | 'info';
  message: string;
  village?: string;
  timestamp: string;
  read: boolean;
}
