export type PotType = 'production' | 'family';

export type TransactionType = 'income' | 'expense';

export type PeriodDays = 7 | 30 | 90;

export type AppStage = 'login' | 'home' | 'consistency' | 'simulator' | 'receipt';

export type RiskLevel = 'safe' | 'caution' | 'danger';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  pot: PotType;
  dateISO: string; // YYYY-MM-DD
  timeLabel: string; // HH:mm
  source: 'voice' | 'manual' | 'seed';
}

export interface ParsedCaptureItem {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  pot: PotType;
}

export interface SafetyMetrics {
  periodDays: PeriodDays;
  grossProductionInflows: number;
  productionCosts: number;
  familyOutflows: number;
  safeSurplus: number;
  monthlySafeSurplus: number;
  activeDays: number;
  consistencyRate: number;
  isReadyForFairCredit: boolean;
}

export interface LoanSimulation {
  monthlySurplusAnchor: number;
  proposedInstallment: number;
  installmentCount: number;
  commitmentRatio: number;
  remainingBuffer: number;
  riskLevel: RiskLevel;
  headline: string;
  guidance: string;
  isApprovedByUser: boolean;
}

export interface UserProfile {
  name: string;
  phone: string;
  businessName: string;
  city: string;
}

export interface ProofReceipt {
  receiptCode: string;
  issuedAtISO: string;
  holderName: string;
  holderPhone: string;
  businessActivity: string;
  periodDays: PeriodDays;
  metrics: SafetyMetrics;
  simulation: LoanSimulation;
}
