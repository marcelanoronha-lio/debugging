import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FileCheck2,
  OctagonAlert,
  Shield,
} from 'lucide-react';
import type { LoanSimulation } from '../types/respiro';
import { formatBRL } from '../utils/finance';

interface LoanSimulatorProps {
  monthlySurplusAnchor: number;
  proposedInstallment: number;
  installmentCount: number;
  simulation: LoanSimulation;
  onChangeInstallment: (value: number) => void;
  onChangeInstallmentCount: (count: number) => void;
  onGenerateReceipt: () => void;
  onBack: () => void;
}

const INSTALLMENT_COUNTS = [6, 12, 18, 24];

export const LoanSimulator: React.FC<LoanSimulatorProps> = ({
  monthlySurplusAnchor,
  proposedInstallment,
  installmentCount,
  simulation,
  onChangeInstallment,
  onChangeInstallmentCount,
  onGenerateReceipt,
  onBack,
}) => {
  const sliderMax = Math.max(800, Math.round(monthlySurplusAnchor * 1.3));
  const safeCeiling40 = Math.round(monthlySurplusAnchor * 0.4);
  const commitmentPct = Math.min(100, Math.round(simulation.commitmentRatio * 100));

  const handleNumericInput = (raw: string) => {
    const cleaned = raw.replace(/[^0-9.,]/g, '').replace(',', '.');
    if (cleaned === '') {
      onChangeInstallment(0);
      return;
    }
    const parsed = parseFloat(cleaned);
    if (Number.isFinite(parsed)) {
      onChangeInstallment(Math.min(50000, Math.max(0, parsed)));
    }
  };

  const statusStyles =
    simulation.riskLevel === 'safe'
      ? {
          container: 'bg-[#EBF5F0] border-[#226D54] text-[#226D54]',
          badgeText: 'SINAL VERDE · PARCELA SEGURA',
          barColor: 'bg-[#226D54]',
          Icon: CheckCircle2,
        }
      : simulation.riskLevel === 'caution'
      ? {
          container: 'bg-[#FEF7EC] border-[#D97706] text-[#92400E]',
          badgeText: 'SINAL AMARELO · MARGEM APERTADA',
          barColor: 'bg-[#D97706]',
          Icon: AlertTriangle,
        }
      : {
          container: 'bg-[#FDF2F2] border-[#BA2D2D] text-[#BA2D2D]',
          badgeText: 'SINAL VERMELHO · RISCO NO RESPIRO',
          barColor: 'bg-[#BA2D2D]',
          Icon: OctagonAlert,
        };

  const StatusIcon = statusStyles.Icon;

  return (
    <div className="px-4 sm:px-6 pt-5 pb-28 space-y-6">
      {/* Header */}
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Voltar"
          className="min-w-[44px] min-h-[44px] rounded-[12px] bg-white border border-[#E7E2D8] flex items-center justify-center text-[#19272E] hover:bg-[#F2EFE9] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <div>
          <h1 className="text-[20px] leading-[1.2] font-medium text-[#19272E]">
            Confronto da Parcela
          </h1>
          <p className="text-[13px] text-[#4F616B]">
            Veja na hora se a parcela cabe sem sufocar sua casa
          </p>
        </div>
      </header>

      {/* Impassable Anchor: Sobra Mensal Comprovada */}
      <section
        aria-label="Limite real da sua sobra mensal"
        className="rounded-[16px] bg-[#19272E] text-white p-5 space-y-2"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] text-white/80 font-medium flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-[#EBF5F0]" aria-hidden="true" />
            Sua Sobra Mensal Comprovada (Teto Real)
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[28px] font-semibold tabular-nums">
            {formatBRL(monthlySurplusAnchor)}
          </span>
          <span className="text-[13px] text-white/80 tabular-nums text-right">
            Parcela ideal até {formatBRL(safeCeiling40)}
          </span>
        </div>
      </section>

      {/* Tactile Input & Slider */}
      <section className="rounded-[16px] bg-white border border-[#E7E2D8] p-5 space-y-5">
        <div className="space-y-2">
          <label
            htmlFor="installment-input"
            className="block text-[15px] font-medium text-[#19272E]"
          >
            Valor da parcela ofertada (por mês)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[18px] font-medium text-[#4F616B] pointer-events-none">
              R$
            </span>
            <input
              id="installment-input"
              type="text"
              inputMode="decimal"
              value={proposedInstallment === 0 ? '' : String(proposedInstallment)}
              onChange={(e) => handleNumericInput(e.target.value)}
              placeholder="0"
              className="w-full h-[56px] pl-12 pr-4 rounded-[12px] bg-[#FBF9F5] border-[1.5px] border-[#E7E2D8] text-[22px] font-semibold tabular-nums text-[#19272E] focus:outline-none focus:border-[#19272E]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-[13px] text-[#4F616B]">
            <span>Arraste para testar</span>
            <span className="tabular-nums">
              {Math.round(simulation.commitmentRatio * 100)}% do seu respiro
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={sliderMax}
            step={10}
            value={Math.min(sliderMax, proposedInstallment)}
            onChange={(e) => onChangeInstallment(Number(e.target.value))}
            aria-label="Controle deslizante do valor da parcela"
            className="respiro-slider"
          />
          <div className="flex items-center justify-between text-[12px] text-[#4F616B] tabular-nums">
            <span>R$ 0</span>
            <span>Seguro: {formatBRL(safeCeiling40)}</span>
            <span>{formatBRL(sliderMax)}</span>
          </div>
        </div>

        {/* Quick Preset Scenario Chips (40px+) */}
        <div className="space-y-2">
          <span className="block text-[13px] text-[#4F616B]">
            Prazo da proposta
          </span>
          <div className="grid grid-cols-4 gap-2">
            {INSTALLMENT_COUNTS.map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => onChangeInstallmentCount(count)}
                className={`min-h-[42px] rounded-[10px] text-[14px] font-medium border tabular-nums cursor-pointer transition-colors ${
                  installmentCount === count
                    ? 'bg-[#19272E] border-[#19272E] text-white'
                    : 'bg-[#FBF9F5] border-[#E7E2D8] text-[#4F616B] hover:text-[#19272E]'
                }`}
              >
                {count}x
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Real-time Cognitive Diagnosis Motor */}
      <section
        aria-live="polite"
        className={`rounded-[16px] border-[1.5px] p-5 space-y-4 ${statusStyles.container}`}
      >
        <div className="flex items-start gap-3">
          <StatusIcon className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-[12px] font-semibold tracking-[0.03em]">
              {statusStyles.badgeText}
            </p>
            <h2 className="text-[18px] leading-[1.3] font-semibold">
              {simulation.headline}
            </h2>
          </div>
        </div>

        {/* Proportion visual bar */}
        <div className="space-y-1.5">
          <div className="h-3 w-full rounded-full bg-white/80 overflow-hidden border border-current/15">
            <div
              className={`h-full transition-all duration-150 ${statusStyles.barColor}`}
              style={{ width: `${commitmentPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[13px] font-medium tabular-nums">
            <span>Parcela: {formatBRL(simulation.proposedInstallment)}</span>
            <span>
              {simulation.remainingBuffer >= 0
                ? `Sobra livre: ${formatBRL(simulation.remainingBuffer)}`
                : `Falta: ${formatBRL(Math.abs(simulation.remainingBuffer))}`}
            </span>
          </div>
        </div>

        <p className="text-[14px] leading-[1.5] text-[#19272E]">
          {simulation.guidance}
        </p>
      </section>

      {/* CTA: Fixar este cenário e gerar comprovante */}
      <button
        type="button"
        onClick={onGenerateReceipt}
        className="w-full h-[56px] px-6 rounded-[12px] bg-[#C85A32] hover:bg-[#B24E29] active:scale-[0.99] text-white text-[15px] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
      >
        <FileCheck2 className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>Fixar este cenário e gerar comprovante</span>
      </button>
    </div>
  );
};
