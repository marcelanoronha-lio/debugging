import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import type { PeriodDays, SafetyMetrics, Transaction } from '../types/respiro';
import { formatBRL, shiftDaysISO } from '../utils/finance';

interface ConsistencyProofProps {
  periodDays: PeriodDays;
  onChangePeriod: (period: PeriodDays) => void;
  metrics: SafetyMetrics;
  transactions: Transaction[];
  onBack: () => void;
  onGoToSimulator: () => void;
}

const PERIOD_OPTIONS: Array<{ value: PeriodDays; label: string }> = [
  { value: 7, label: '7 dias' },
  { value: 30, label: '30 dias' },
  { value: 90, label: '90 dias' },
];

export const ConsistencyProof: React.FC<ConsistencyProofProps> = ({
  periodDays,
  onChangePeriod,
  metrics,
  transactions,
  onBack,
  onGoToSimulator,
}) => {
  // Build day activity strip for visual rhythm (last min(periodDays, 30) days)
  const visibleDays = Math.min(periodDays, 30);
  const activeDates = new Set(transactions.map((t) => t.dateISO));
  const rhythmDots = Array.from({ length: visibleDays }, (_, idx) => {
    const daysAgo = visibleDays - 1 - idx;
    const iso = shiftDaysISO(daysAgo);
    return {
      iso,
      active: activeDates.has(iso),
    };
  });

  const isPositiveSurplus = metrics.safeSurplus > 0;

  return (
    <div className="px-4 sm:px-6 pt-5 pb-28 space-y-6">
      {/* Header */}
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Voltar para o início"
          className="min-w-[44px] min-h-[44px] rounded-[12px] bg-white border border-[#E7E2D8] flex items-center justify-center text-[#19272E] hover:bg-[#F2EFE9] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <div>
          <h1 className="text-[20px] leading-[1.2] font-medium text-[#19272E]">
            Prova de Progresso
          </h1>
          <p className="text-[13px] text-[#4F616B]">
            Seu ritmo real de trabalho sem olhar só para o saldo do dia
          </p>
        </div>
      </header>

      {/* Temporal Filter Tabs: 7 dias | 30 dias | 90 dias */}
      <div
        role="tablist"
        aria-label="Período de análise"
        className="grid grid-cols-3 gap-1.5 p-1.5 rounded-[14px] bg-[#F2EFE9] border border-[#E7E2D8]"
      >
        {PERIOD_OPTIONS.map((opt) => {
          const active = periodDays === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangePeriod(opt.value)}
              className={`min-h-[44px] px-3 rounded-[10px] text-[15px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#19272E] text-white'
                  : 'text-[#4F616B] hover:text-[#19272E]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Rhythm Card */}
      <section className="rounded-[16px] bg-white border border-[#E7E2D8] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-[12px] bg-[#EBF5F0] text-[#226D54] flex items-center justify-center shrink-0">
            <CalendarCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-[16px] leading-[1.4] font-medium text-[#19272E]">
              Você trabalhou e movimentou seu negócio em{' '}
              <span className="text-[#226D54] font-semibold tabular-nums">
                {metrics.activeDays} dos últimos {metrics.periodDays} dias
              </span>
              .
            </p>
            <p className="text-[13px] text-[#4F616B] tabular-nums">
              Ritmo de progresso: {metrics.consistencyRate}% do período com registro
            </p>
          </div>
        </div>

        {/* Visual Rhythm Grid */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-[12px] text-[#4F616B]">
            <span>
              {periodDays === 90
                ? 'Últimos 30 dias em destaque'
                : `Linha do tempo (${periodDays} dias)`}
            </span>
            <span>Dia ativo · Sem registro</span>
          </div>
          <div
            className="grid gap-1.5"
            style={{
              gridTemplateColumns: `repeat(${
                visibleDays <= 7 ? 7 : 15
              }, minmax(0, 1fr))`,
            }}
            aria-label={`Mapa de atividade dos últimos ${visibleDays} dias`}
          >
            {rhythmDots.map((dot) => (
              <div
                key={dot.iso}
                title={`${dot.iso}: ${dot.active ? 'Com movimento' : 'Sem registro'}`}
                className={`h-3.5 rounded-[4px] ${
                  dot.active ? 'bg-[#226D54]' : 'bg-[#F2EFE9] border border-[#E7E2D8]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Auditable Balance Card */}
      <section
        aria-label="Balanço auditável do período"
        className="rounded-[16px] bg-white border border-[#E7E2D8] overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-[#E7E2D8] flex items-center justify-between">
          <h2 className="text-[16px] font-medium text-[#19272E]">
            Balanço auditável ({metrics.periodDays} dias)
          </h2>
          <TrendingUp className="w-4 h-4 text-[#4F616B]" aria-hidden="true" />
        </div>

        <div className="divide-y divide-[#E7E2D8]">
          <div className="px-5 py-3.5 flex items-center justify-between gap-3">
            <span className="text-[15px] text-[#4F616B]">Entradas Brutas</span>
            <span className="text-[16px] font-semibold text-[#226D54] tabular-nums">
              + {formatBRL(metrics.grossProductionInflows)}
            </span>
          </div>

          <div className="px-5 py-3.5 flex items-center justify-between gap-3">
            <span className="text-[15px] text-[#4F616B]">Reposição de Insumos</span>
            <span className="text-[16px] font-semibold text-[#19272E] tabular-nums">
              - {formatBRL(metrics.productionCosts)}
            </span>
          </div>

          <div className="px-5 py-3.5 flex items-center justify-between gap-3">
            <span className="text-[15px] text-[#4F616B]">Transferência Casa</span>
            <span className="text-[16px] font-semibold text-[#19272E] tabular-nums">
              - {formatBRL(metrics.familyOutflows)}
            </span>
          </div>

          <div
            className={`px-5 py-4 flex items-center justify-between gap-3 ${
              isPositiveSurplus ? 'bg-[#EBF5F0]' : 'bg-[#FDF2F2]'
            }`}
          >
            <div>
              <span
                className={`text-[15px] font-semibold block ${
                  isPositiveSurplus ? 'text-[#226D54]' : 'text-[#BA2D2D]'
                }`}
              >
                Sobra Segura Comprovada
              </span>
              {metrics.periodDays !== 30 && (
                <span className="text-[12px] text-[#4F616B] tabular-nums">
                  Média mensal estimada: {formatBRL(metrics.monthlySafeSurplus)}
                </span>
              )}
            </div>
            <span
              className={`text-[22px] font-semibold tabular-nums whitespace-nowrap ${
                isPositiveSurplus ? 'text-[#226D54]' : 'text-[#BA2D2D]'
              }`}
            >
              {formatBRL(metrics.safeSurplus)}
            </span>
          </div>
        </div>
      </section>

      {/* Readiness Seal */}
      <section
        className={`rounded-[12px] border p-4 flex items-start gap-3 ${
          metrics.isReadyForFairCredit
            ? 'bg-[#EBF5F0] border-[#226D54] text-[#226D54]'
            : 'bg-[#F2EFE9] border-[#E7E2D8] text-[#19272E]'
        }`}
      >
        <ShieldCheck className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="text-[16px] font-semibold">
            {metrics.isReadyForFairCredit
              ? 'Prontidão Validada para Crédito Justo'
              : 'Progresso em Formação'}
          </p>
          <p className="text-[13px] leading-[1.45] opacity-90">
            {metrics.isReadyForFairCredit
              ? 'Seu histórico mostra ritmo firme de vendas e sobra real depois de pagar insumos e casa.'
              : 'Continue anotando seus movimentos diários para consolidar sua prova de ritmo e sobra livre.'}
          </p>
        </div>
      </section>

      {/* Direct CTA to Loan Confrontation */}
      <button
        type="button"
        onClick={onGoToSimulator}
        className="w-full h-[56px] px-6 rounded-[12px] bg-[#C85A32] hover:bg-[#B24E29] active:scale-[0.99] text-white text-[15px] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
      >
        <span>Testar se uma parcela cabe aqui</span>
        <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
};