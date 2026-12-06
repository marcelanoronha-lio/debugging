import React from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarCheck,
  ChevronRight,
  Home,
  ShieldAlert,
  ShieldCheck,
  Store,
  Trash2,
} from 'lucide-react';
import type { SafetyMetrics, Transaction, UserProfile } from '../types/respiro';
import { formatBRL, getTodayISO } from '../utils/finance';

interface HomeMirrorProps {
  user: UserProfile;
  metrics30d: SafetyMetrics;
  transactions: Transaction[];
  onOpenConsistency: () => void;
  onOpenSimulator: () => void;
  onDeleteTransaction: (id: string) => void;
  onOpenLearnAlerts?: () => void;
}

export const HomeMirror: React.FC<HomeMirrorProps> = ({
  user,
  metrics30d,
  transactions,
  onOpenConsistency,
  onOpenSimulator,
  onDeleteTransaction,
  onOpenLearnAlerts,
}) => {
  const todayISO = getTodayISO();
  const todayTransactions = transactions.filter((tx) => tx.dateISO === todayISO);

  const isPositiveSurplus = metrics30d.safeSurplus > 0;

  return (
    <div className="px-4 sm:px-6 pt-6 pb-28 space-y-6">
      {/* Top Greeting & Interactive Consistency Chip */}
      <header className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[13px] text-[#4F616B]">{user.businessName}</p>
            <h1 className="text-[24px] leading-[1.2] font-medium text-[#19272E] mt-0.5">
              Bom dia, {user.name}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenConsistency}
          className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-[20px] bg-[#EBF5F0] border border-[#226D54]/30 text-[#226D54] text-[14px] font-medium hover:bg-[#DFEFE7] active:scale-[0.98] transition-all cursor-pointer"
        >
          <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums whitespace-nowrap">
            Constância: {metrics30d.activeDays} dias ativos
          </span>
          <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </header>

      {/* Card Divisor de 2 Caixas */}
      <section
        aria-label="Divisor de duas caixas e respiro livre"
        className="rounded-[16px] bg-white border border-[#E7E2D8] overflow-hidden"
      >
        {/* Caixa da Produção */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-[12px] bg-[#F2EFE9] flex items-center justify-center shrink-0 text-[#19272E]">
              <Store className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[16px] font-medium text-[#19272E]">
                Caixa da Produção
              </h2>
              <p className="text-[14px] text-[#4F616B]">Para insumos e despesas</p>
              <p className="text-[13px] text-[#4F616B] mt-1 tabular-nums">
                Vendas no mês: {formatBRL(metrics30d.grossProductionInflows)}
              </p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="text-[18px] font-semibold text-[#19272E] tabular-nums whitespace-nowrap">
              {formatBRL(metrics30d.productionCosts)}
            </span>
          </div>
        </div>

        {/* Linha de Separação Física 1px */}
        <div className="h-[1px] bg-[#E7E2D8] mx-5" />

        {/* Caixa da Família */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-[12px] bg-[#F2EFE9] flex items-center justify-center shrink-0 text-[#19272E]">
              <Home className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[16px] font-medium text-[#19272E]">
                Caixa da Família
              </h2>
              <p className="text-[14px] text-[#4F616B]">Para a comida e contas da casa</p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="text-[18px] font-semibold text-[#19272E] tabular-nums whitespace-nowrap">
              {formatBRL(metrics30d.familyOutflows)}
            </span>
          </div>
        </div>

        {/* Linha de Separação Física 1px */}
        <div className="h-[1px] bg-[#E7E2D8]" />

        {/* Destaque Hero: Respiro Livre no Mês */}
        <div
          className={`p-5 ${
            isPositiveSurplus ? 'bg-[#EBF5F0]' : 'bg-[#FDF2F2]'
          }`}
        >
          <p
            className={`text-[13px] font-medium tracking-[0.02em] ${
              isPositiveSurplus ? 'text-[#226D54]' : 'text-[#BA2D2D]'
            }`}
          >
            SEU RESPIRO LIVRE NO MÊS
          </p>
          <div className="mt-1 flex items-baseline justify-between gap-3">
            <span
              className={`text-[28px] leading-[1.15] font-semibold tabular-nums ${
                isPositiveSurplus ? 'text-[#226D54]' : 'text-[#BA2D2D]'
              }`}
            >
              {formatBRL(metrics30d.safeSurplus)}
            </span>
            <button
              type="button"
              onClick={onOpenConsistency}
              className={`text-[14px] font-medium underline underline-offset-4 min-h-[40px] px-1 shrink-0 cursor-pointer ${
                isPositiveSurplus ? 'text-[#226D54]' : 'text-[#BA2D2D]'
              }`}
            >
              Ver balanço
            </button>
          </div>
        </div>
      </section>

      {/* Card de Incentivo Protetivo */}
      <section
        aria-label="Proteção antes de parcelar"
        className="rounded-[12px] bg-[#F2EFE9] border border-[#E7E2D8] p-4 space-y-3"
      >
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#19272E] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[15px] leading-[1.45] text-[#19272E]">
            Vai parcelar algo hoje? Veja antes se a parcela cabe no seu respiro.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenSimulator}
          className="w-full h-[48px] px-4 rounded-[12px] bg-[#19272E] hover:bg-[#23353E] active:scale-[0.99] text-white text-[15px] font-medium flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <span>Simular parcela com segurança</span>
          <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </section>

      {/* Feed de Registros do Dia */}
      <section aria-label="Registros de hoje" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-medium text-[#19272E]">
            Registros de hoje
          </h2>
          <span className="text-[13px] text-[#4F616B] tabular-nums">
            {todayTransactions.length}{' '}
            {todayTransactions.length === 1 ? 'movimento' : 'movimentos'}
          </span>
        </div>

        {todayTransactions.length === 0 ? (
          <div className="rounded-[16px] bg-white border border-[#E7E2D8] p-6 text-center space-y-1">
            <p className="text-[15px] font-medium text-[#19272E]">
              Nenhum registro hoje ainda
            </p>
            <p className="text-[14px] text-[#4F616B]">
              Toque no botão de microfone abaixo para falar sua primeira venda ou gasto.
            </p>
          </div>
        ) : (
          <div className="rounded-[16px] bg-white border border-[#E7E2D8] divide-y divide-[#E7E2D8]">
            {todayTransactions.map((tx) => {
              const isIncome = tx.type === 'income';
              const potLabel =
                tx.pot === 'production' ? 'Caixa da Produção' : 'Caixa da Família';

              return (
                <div
                  key={tx.id}
                  className="px-4 py-3.5 min-h-[64px] flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        isIncome
                          ? 'bg-[#EBF5F0] text-[#226D54]'
                          : 'bg-[#F2EFE9] text-[#19272E]'
                      }`}
                    >
                      {isIncome ? (
                        <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[15px] font-medium text-[#19272E] truncate">
                        {tx.title}
                      </p>
                      <p className="text-[13px] text-[#4F616B] flex items-center gap-1.5">
                        <span>{potLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{tx.timeLabel}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`text-[15px] font-semibold tabular-nums whitespace-nowrap ${
                        isIncome ? 'text-[#226D54]' : 'text-[#19272E]'
                      }`}
                    >
                      {isIncome ? '+' : '-'} {formatBRL(tx.amount)}
                    </span>
                    {tx.source !== 'seed' && (
                      <button
                        type="button"
                        onClick={() => onDeleteTransaction(tx.id)}
                        aria-label={`Remover ${tx.title}`}
                        className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-[10px] text-[#4F616B] hover:text-[#BA2D2D] hover:bg-[#FDF2F2] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* BANNER DE ALERTA ANTI-GOLPE (AO FINAL DA PÁGINA DA HOME) */}
      {onOpenLearnAlerts && (
        <section
          aria-label="Alerta da Semana Anti-Golpe"
          className="bg-white border-4 border-[#D94E34] rounded-[22px] p-4.5 space-y-3 shadow-md relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-[#D94E34] text-white text-[13px] font-extrabold tracking-wide uppercase">
              Alerta da Semana
            </span>
            <span className="text-[13px] font-bold text-slate-600 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#D94E34]" aria-hidden="true" />
              Proteção Ativa
            </span>
          </div>

          <div>
            <h2 className="text-[20px] font-extrabold text-[#1A1A2E] leading-tight">
              Golpe do falso funcionário de banco
            </h2>
            <p className="text-[16px] text-slate-800 leading-snug mt-1.5">
              Estão ligando pedindo código de SMS para &ldquo;desbloquear&rdquo; Pix. Banco de verdade nunca pede isso.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenLearnAlerts}
            className="w-full min-h-[52px] px-4 rounded-[14px] bg-[#D94E34] hover:bg-[#C23C23] active:scale-[0.99] text-white text-[17px] font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <span>Abrir alerta e fazer quiz (2 min)</span>
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </section>
      )}
    </div>
  );
};