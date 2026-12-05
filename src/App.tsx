import React, { useState } from 'react';
import { NavTab, BusinessProfile, CashTransaction } from './types/conectadas';
import { OnboardingMultimodal } from './components/onboarding/OnboardingMultimodal';
import { RegistroCaixa } from './components/caixa/RegistroCaixa';
import { SeparadorCasaNegocio } from './components/caixa/SeparadorCasaNegocio';
import { PainelSaudeCaixa } from './components/painel/PainelSaudeCaixa';
import { CentralSeguranca } from './components/seguranca/CentralSeguranca';
import { CentralAprender } from './components/aprender/CentralAprender';
import { BottomNav } from './components/common/BottomNav';
import { RotateCcw } from 'lucide-react';

export const App: React.FC = () => {
  // Controle de Onboarding (Inicia ativo para permitir a demonstração inicial)
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<BusinessProfile | null>(null);

  // Navegação Principal das Abas
  const [activeTab, setActiveTab] = useState<NavTab>('registrar');

  // Sub-rota para o Separador Casa vs. Negócio quando acionado a partir do Registro
  const [isInSeparatorView, setIsInSeparatorView] = useState<boolean>(false);

  // Histórico de transações compartilhadas em memória simulada
  const [transactions, setTransactions] = useState<CashTransaction[]>([]);

  const handleOnboardingComplete = (profile: BusinessProfile) => {
    setUserProfile(profile);
    setIsOnboardingCompleted(true);
    setActiveTab('registrar');
  };

  const handleAddTransactions = (newTxs: CashTransaction[]) => {
    setTransactions((prev) => [...newTxs, ...prev]);
  };

  const handleResetForDemo = () => {
    setIsOnboardingCompleted(false);
    setIsInSeparatorView(false);
    setActiveTab('registrar');
  };

  return (
    <div className="min-h-screen bg-[#1E1E2F] flex items-center justify-center sm:py-6 antialiased font-sans">
      {/* Moldura Mobile-First (Simulando Viewport de Smartphone 390x844 em Desktop) */}
      <div className="relative w-full max-w-[440px] min-h-screen sm:min-h-[844px] bg-[#FAF8F5] shadow-2xl sm:rounded-3xl overflow-hidden flex flex-col border border-[#CBD5E1]">
        
        {/* Botão Utilitário de Demonstração (Permite reiniciar o Onboarding a qualquer momento no Hackathon) */}
        {isOnboardingCompleted && (
          <aside className="bg-[#1A1A2E] text-white px-3 py-1 flex items-center justify-between text-[11px] font-bold z-50">
            <span className="text-[#B8E93B] truncate max-w-[220px]">
              👤 {userProfile?.name || 'Jussara'} • {userProfile?.category || 'Marmitas'}
            </span>
            <button
              type="button"
              onClick={handleResetForDemo}
              title="Reiniciar Onboarding para apresentar aos jurados"
              className="inline-flex items-center gap-1 text-purple-200 hover:text-white transition-colors focus:outline-none"
            >
              <RotateCcw className="w-3 h-3 text-[#B8E93B]" aria-hidden="true" />
              <span>Reiniciar Onboarding</span>
            </button>
          </aside>
        )}

        {/* FLUXO 1: ONBOARDING INCLUSIVO */}
        {!isOnboardingCompleted ? (
          <OnboardingMultimodal onComplete={handleOnboardingComplete} />
        ) : (
          /* FLUXO PRINCIPAL DO APLICATIVO */
          <div className="flex-1 flex flex-col relative">
            {/* TELA DE SEPARAÇÃO (SUB-ROTA DO CAIXA) */}
            {isInSeparatorView ? (
              <SeparadorCasaNegocio
                onBack={() => setIsInSeparatorView(false)}
                onNavigateToDashboard={() => {
                  setIsInSeparatorView(false);
                  setActiveTab('painel');
                }}
              />
            ) : (
              <>
                {/* ABA 1: REGISTRAR CAIXA */}
                {activeTab === 'registrar' && (
                  <RegistroCaixa
                    onAddTransactions={handleAddTransactions}
                    onNavigateToSeparator={() => setIsInSeparatorView(true)}
                  />
                )}

                {/* ABA 2: PAINEL DE SAÚDE DO CAIXA */}
                {activeTab === 'painel' && (
                  <PainelSaudeCaixa
                    onNavigateToDebtDetector={() => setActiveTab('aprender')}
                  />
                )}

                {/* ABA 3: CENTRAL DE SEGURANÇA */}
                {activeTab === 'seguranca' && <CentralSeguranca />}

                {/* ABA 4: APRENDER & FERRAMENTAS */}
                {activeTab === 'aprender' && <CentralAprender />}
              </>
            )}

            {/* BARRA DE NAVEGAÇÃO INFERIOR FIXA (BOTTOM NAV) */}
            {!isInSeparatorView && (
              <BottomNav
                activeTab={activeTab}
                onTabChange={(tab) => {
                  setIsInSeparatorView(false);
                  setActiveTab(tab);
                }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;

