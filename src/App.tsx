import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarCheck,
  FileText,
  Home as HomeIcon,
  Mic,
  SlidersHorizontal,
  User,
} from 'lucide-react';
import { ConsistencyProof } from './components/ConsistencyProof';
import { EscudoGolpesScreen } from './components/EscudoGolpesScreen';
import { EvidentiaryReceipt } from './components/EvidentiaryReceipt';
import { HomeMirror } from './components/HomeMirror';
import { LearnAlertsScreen } from './components/LearnAlertsScreen';
import { LoanSimulator } from './components/LoanSimulator';
import { SovereignLogin } from './components/SovereignLogin';
import { UserProfileView } from './components/UserProfileView';
import { VoiceCaptureSheet } from './components/VoiceCaptureSheet';
import { buildSeedTransactions, DEFAULT_USER_PROFILE } from './data/seedData';
import type {
  AppStage,
  ParsedCaptureItem,
  PeriodDays,
  ProofReceipt,
  Transaction,
  UserProfile,
} from './types/respiro';
import {
  calculateSafetyMetrics,
  evaluateLoanSimulation,
  generateReceiptCode,
  getTodayISO,
} from './utils/finance';

const STORAGE_KEY = 'respiro_seguro_device_v1';

type ExtendedStage = AppStage | 'profile' | 'security' | 'learn';

interface PersistedState {
  isAuthenticated: boolean;
  user: UserProfile;
  transactions: Transaction[];
  proposedInstallment: number;
  installmentCount: number;
  monthlyHouseSupport?: number;
  cycleStartDay?: number;
}

function loadInitialState(): PersistedState {
  const fallback: PersistedState = {
    isAuthenticated: false,
    user: DEFAULT_USER_PROFILE,
    transactions: buildSeedTransactions(),
    proposedInstallment: 200,
    installmentCount: 12,
    monthlyHouseSupport: 1600,
    cycleStartDay: 1,
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (!Array.isArray(parsed.transactions) || parsed.transactions.length === 0) {
      return fallback;
    }
    return {
      isAuthenticated: Boolean(parsed.isAuthenticated),
      user: parsed.user?.name ? parsed.user : fallback.user,
      transactions: parsed.transactions,
      proposedInstallment:
        typeof parsed.proposedInstallment === 'number'
          ? parsed.proposedInstallment
          : fallback.proposedInstallment,
      installmentCount:
        typeof parsed.installmentCount === 'number'
          ? parsed.installmentCount
          : fallback.installmentCount,
      monthlyHouseSupport:
        typeof parsed.monthlyHouseSupport === 'number'
          ? parsed.monthlyHouseSupport
          : 1600,
      cycleStartDay:
        typeof parsed.cycleStartDay === 'number'
          ? parsed.cycleStartDay
          : 1,
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [initial] = useState<PersistedState>(() => loadInitialState());

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    initial.isAuthenticated
  );
  const [user, setUser] = useState<UserProfile>(initial.user);
  const [transactions, setTransactions] = useState<Transaction[]>(
    initial.transactions
  );
  const [stage, setStage] = useState<ExtendedStage>(
    initial.isAuthenticated ? 'home' : 'login'
  );
  const [periodDays, setPeriodDays] = useState<PeriodDays>(30);
  const [proposedInstallment, setProposedInstallment] = useState<number>(
    initial.proposedInstallment
  );
  const [installmentCount, setInstallmentCount] = useState<number>(
    initial.installmentCount
  );
  const [monthlyHouseSupport, setMonthlyHouseSupport] = useState<number>(
    initial.monthlyHouseSupport ?? 1600
  );
  const [cycleStartDay, setCycleStartDay] = useState<number>(
    initial.cycleStartDay ?? 1
  );
  const [isCaptureOpen, setIsCaptureOpen] = useState<boolean>(false);
  const [receipt, setReceipt] = useState<ProofReceipt | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');

  // Trava de rolagem nativa de app móvel quando o Bottom Sheet estiver aberto
  useEffect(() => {
    if (isCaptureOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isCaptureOpen]);

  // Persist sovereignly in local device storage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        isAuthenticated,
        user,
        transactions,
        proposedInstallment,
        installmentCount,
        monthlyHouseSupport,
        cycleStartDay,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    isAuthenticated,
    user,
    transactions,
    proposedInstallment,
    installmentCount,
    monthlyHouseSupport,
    cycleStartDay,
  ]);

  const metrics30d = useMemo(
    () => calculateSafetyMetrics(transactions, 30),
    [transactions]
  );

  const periodMetrics = useMemo(
    () => calculateSafetyMetrics(transactions, periodDays),
    [transactions, periodDays]
  );

  const simulation = useMemo(
    () =>
      evaluateLoanSimulation(
        metrics30d.monthlySafeSurplus,
        proposedInstallment,
        installmentCount
      ),
    [metrics30d.monthlySafeSurplus, proposedInstallment, installmentCount]
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? '' : curr));
    }, 2800);
  }, []);

  const handleLoginSuccess = useCallback((phone: string, name: string) => {
    setUser((prev) => ({
      ...prev,
      phone,
      name,
    }));
    setIsAuthenticated(true);
    setStage('home');
  }, []);

  const handleConfirmCapture = useCallback(
    (items: ParsedCaptureItem[], source: 'voice' | 'manual') => {
      const now = new Date();
      const todayISO = getTodayISO(now);
      const timeLabel = now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });

      const created: Transaction[] = items.map((item, idx) => ({
        id: `${source}-${now.getTime()}-${idx}`,
        title: item.title,
        amount: item.amount,
        type: item.type,
        pot: item.pot,
        dateISO: todayISO,
        timeLabel,
        source,
      }));

      setTransactions((prev) => [...created, ...prev]);
      showToast(
        created.length === 1
          ? 'Movimento guardado na caixa.'
          : `${created.length} movimentos separados nas caixas.`
      );
    },
    [showToast]
  );

  const handleDeleteTransaction = useCallback(
    (id: string) => {
      setTransactions((prev) => prev.filter((tx) => tx.id !== id));
      showToast('Registro removido.');
    },
    [showToast]
  );

  const handleGenerateReceipt = useCallback(() => {
    const newReceipt: ProofReceipt = {
      receiptCode: generateReceiptCode(),
      issuedAtISO: new Date().toISOString(),
      holderName: user.name,
      holderPhone: user.phone,
      businessActivity: user.businessName,
      periodDays: 30,
      metrics: metrics30d,
      simulation: {
        ...simulation,
        isApprovedByUser: true,
      },
    };
    setReceipt(newReceipt);
    setStage('receipt');
  }, [metrics30d, simulation, user.businessName, user.name, user.phone]);

  const activeReceipt: ProofReceipt = useMemo(() => {
    if (receipt) return receipt;
    return {
      receiptCode: generateReceiptCode(),
      issuedAtISO: new Date().toISOString(),
      holderName: user.name,
      holderPhone: user.phone,
      businessActivity: user.businessName,
      periodDays: 30,
      metrics: metrics30d,
      simulation,
    };
  }, [metrics30d, receipt, simulation, user.businessName, user.name, user.phone]);

  // Handlers de Soberania do Perfil
  const handleUpdateProfile = useCallback(
    (updated: Partial<UserProfile>) => {
      setUser((prev) => ({ ...prev, ...updated }));
      showToast('Dados de identificação atualizados.');
    },
    [showToast]
  );

  const handleUpdateHouseSupport = useCallback(
    (amount: number) => {
      setMonthlyHouseSupport(amount);
      showToast('Sustento da casa atualizado.');
    },
    [showToast]
  );

  const handleUpdateCycleDay = useCallback(
    (day: number) => {
      setCycleStartDay(day);
      showToast(`Ciclo ajustado para dia ${day}.`);
    },
    [showToast]
  );

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
    setStage('login');
    showToast('Você desconectou deste aparelho.');
  }, [showToast]);

  const handleResetAllData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    const fresh = loadInitialState();
    setUser(fresh.user);
    setTransactions(fresh.transactions);
    setProposedInstallment(fresh.proposedInstallment);
    setInstallmentCount(fresh.installmentCount);
    setMonthlyHouseSupport(1600);
    setCycleStartDay(1);
    setReceipt(null);
    setIsAuthenticated(false);
    setStage('login');
    showToast('Caderno zerado e todos os dados foram apagados.');
  }, [showToast]);

  return (
    <div className="min-h-dvh bg-[#F2EFE9] flex justify-center">
      <div
        className={`w-full max-w-md min-h-dvh bg-[#FBF9F5] md:border-x md:border-[#E7E2D8] relative flex flex-col ${
          isCaptureOpen ? 'overflow-hidden' : ''
        }`}
      >
        {/* Feedback toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-[12px] bg-[#19272E] text-white text-[14px] font-medium shadow-lg no-print"
          >
            {toastMessage}
          </div>
        )}

        {/* Active Stage (com padding-bottom para a Tab Bar global) */}
        <main className={`flex-1 ${isAuthenticated && stage !== 'login' ? 'pb-[72px]' : ''}`}>
          {stage === 'login' && (
            <SovereignLogin
              initialPhone={user.phone}
              initialName={user.name}
              onLoginSuccess={handleLoginSuccess}
            />
          )}

          {stage === 'home' && (
            <HomeMirror
              user={user}
              metrics30d={metrics30d}
              transactions={transactions}
              onOpenConsistency={() => setStage('consistency')}
              onOpenSimulator={() => setStage('simulator')}
              onDeleteTransaction={handleDeleteTransaction}
              onOpenLearnAlerts={() => setStage('learn')}
            />
          )}

          {stage === 'consistency' && (
            <ConsistencyProof
              periodDays={periodDays}
              onChangePeriod={setPeriodDays}
              metrics={periodMetrics}
              transactions={transactions}
              onBack={() => setStage('home')}
              onGoToSimulator={() => setStage('simulator')}
            />
          )}

          {stage === 'simulator' && (
            <LoanSimulator
              monthlySurplusAnchor={metrics30d.monthlySafeSurplus}
              proposedInstallment={proposedInstallment}
              installmentCount={installmentCount}
              simulation={simulation}
              onChangeInstallment={setProposedInstallment}
              onChangeInstallmentCount={setInstallmentCount}
              onGenerateReceipt={handleGenerateReceipt}
              onBack={() => setStage('home')}
            />
          )}

          {stage === 'receipt' && (
            <EvidentiaryReceipt
              receipt={activeReceipt}
              onBackToSimulator={() => setStage('simulator')}
              onBackToHome={() => setStage('home')}
            />
          )}

          {stage === 'profile' && (
            <UserProfileView
              user={user}
              transactions={transactions}
              activeDaysCount={metrics30d.activeDays}
              monthlyHouseSupport={monthlyHouseSupport}
              cycleStartDay={cycleStartDay}
              onUpdateProfile={handleUpdateProfile}
              onUpdateHouseSupport={handleUpdateHouseSupport}
              onUpdateCycleDay={handleUpdateCycleDay}
              onLogout={handleLogout}
              onResetAllData={handleResetAllData}
              onBack={() => setStage('home')}
              onOpenSecurity={() => setStage('security')}
            />
          )}

          {stage === 'security' && (
            <EscudoGolpesScreen
              onBack={() => setStage('profile')}
            />
          )}

          {stage === 'learn' && (
            <LearnAlertsScreen
              onBack={() => setStage('home')}
            />
          )}
        </main>

        {/* Thumb Zone Bottom Navigation Global (5 itens incluindo Aprender) */}
        {isAuthenticated && stage !== 'login' && (
          <nav
            aria-label="Navegação principal"
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-[#FBF9F5]/95 backdrop-blur-md border-t border-[#E7E2D8] no-print"
          >
            <div className="grid grid-cols-5 items-center h-[68px] px-2">
              <button
                type="button"
                onClick={() => setStage('home')}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-[12px] cursor-pointer transition-colors ${
                  stage === 'home'
                    ? 'text-[#19272E] font-semibold'
                    : 'text-[#4F616B] hover:text-[#19272E]'
                }`}
              >
                <HomeIcon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] whitespace-nowrap">Caixas</span>
              </button>

              <button
                type="button"
                onClick={() => setStage('consistency')}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-[12px] cursor-pointer transition-colors ${
                  stage === 'consistency'
                    ? 'text-[#19272E] font-semibold'
                    : 'text-[#4F616B] hover:text-[#19272E]'
                }`}
              >
                <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] whitespace-nowrap">Constância</span>
              </button>

              {/* Center 56dp Terracotta Microphone FAB */}
              <div className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setIsCaptureOpen(true)}
                  aria-label="Anotar venda ou gasto por voz"
                  className="w-[56px] h-[56px] -mt-5 rounded-full bg-[#C85A32] hover:bg-[#B24E29] active:scale-95 text-white shadow-lg ring-4 ring-[#FBF9F5] flex items-center justify-center transition-transform cursor-pointer"
                >
                  <Mic className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setStage('learn')}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-[12px] cursor-pointer transition-colors ${
                  stage === 'learn'
                    ? 'text-[#19272E] font-semibold'
                    : 'text-[#4F616B] hover:text-[#19272E]'
                }`}
              >
                <BookOpen className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] whitespace-nowrap">Aprender</span>
              </button>

              {/* Acesso ao Perfil */}
              <button
                type="button"
                onClick={() => setStage('profile')}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-[12px] cursor-pointer transition-colors ${
                  stage === 'profile' || stage === 'security'
                    ? 'text-[#19272E] font-semibold'
                    : 'text-[#4F616B] hover:text-[#19272E]'
                }`}
              >
                <User className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] whitespace-nowrap">Perfil</span>
              </button>
            </div>
          </nav>
        )}

        {/* Etapa 3: Chat Conversacional de Captura */}
        <VoiceCaptureSheet
          isOpen={isCaptureOpen}
          onClose={() => setIsCaptureOpen(false)}
          onConfirmItems={handleConfirmCapture}
        />
      </div>
    </div>
  );
}