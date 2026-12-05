export type NavTab = 'registrar' | 'painel' | 'seguranca' | 'aprender';

export type SensoryPreference = 'screen_reader' | 'libras' | 'standard';

export interface BusinessProfile {
  name: string;
  category: string;
  sensoryPreference: SensoryPreference;
  onboardingCompleted: boolean;
}

export type TransactionType = 'income' | 'expense';
export type AllocationTarget = 'business' | 'home' | 'split';

export interface CashTransaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  allocation: AllocationTarget;
  isAutomatic?: boolean;
  date: string;
}

export interface SimulatedPixItem {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  date: string;
  isRegistered: boolean;
}

export type PeriodFilter = 'today' | '7days' | '30days';

export interface DashboardMetrics {
  period: PeriodFilter;
  periodLabel: string;
  totalIncome: number;
  totalBusinessExpense: number;
  netProfit: number;
  separatedHomeExpense: number;
  daysWithSales: number;
  totalDaysInPeriod: number;
}

export interface SecurityCheckItem {
  id: string;
  title: string;
  purpose: string;
  isCompleted: boolean;
  steps: string[];
}

export type RiskLevel = 'safe' | 'warning' | 'danger';

export interface AnalysisResult {
  id: string;
  verdictTitle: string;
  riskLevel: RiskLevel;
  explanation: string[];
  recommendation: string;
  timestamp: string;
}

export interface PixReceiptAnalysis {
  id: string;
  status: 'scheduled' | 'completed';
  amount: number;
  recipient: string;
  scheduledDate?: string;
  riskTitle: string;
  riskLevel: RiskLevel;
  warningAlert?: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface EconomeseTranslation {
  summary: string[];
  attentionPoints: string[];
  glossary: GlossaryTerm[];
}

export interface LoanCalculationResult {
  requestedAmount: number;
  installmentAmount: number;
  monthsCount: number;
  totalPaid: number;
  totalInterest: number;
  interestPercentage: number;
  monthlyIncomeCommitmentPct: number;
  riskLevel: RiskLevel;
  verdictTitle: string;
  practicalAdvice: string;
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export interface AntiScamPill {
  id: string;
  title: string;
  durationMinutes: number;
  isCompleted: boolean;
  howItWorks: string;
  dangerSigns: string[];
  whatToDoNow: string;
  quiz: QuizQuestion[];
}

export interface PracticalTrackStep {
  item: string;
  cost: number;
}

export interface PracticalTrack {
  id: string;
  title: string;
  durationMinutes: number;
  isCompleted: boolean;
  coreIdea: string;
  practicalExample: {
    breakdown: PracticalTrackStep[];
    totalCost: number;
    suggestedPrice: number;
    netProfit: number;
  };
  dailyAction: string;
}


