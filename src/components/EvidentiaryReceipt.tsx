import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Printer,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import type { ProofReceipt } from '../types/respiro';
import { formatBRL } from '../utils/finance';

interface EvidentiaryReceiptProps {
  receipt: ProofReceipt;
  onBackToSimulator: () => void;
  onBackToHome: () => void;
}

export const EvidentiaryReceipt: React.FC<EvidentiaryReceiptProps> = ({
  receipt,
  onBackToSimulator,
  onBackToHome,
}) => {
  const [copied, setCopied] = useState(false);

  const issuedDate = new Date(receipt.issuedAtISO);
  const formattedDate = issuedDate.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const formattedTime = issuedDate.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const safeLimit = receipt.metrics.monthlySafeSurplus * 0.4;
  const isSafeDecision = receipt.simulation.riskLevel === 'safe';

  const handleCopySummary = async () => {
    const summaryText = [
      `COMPROVANTE DE RESPIRO SEGURO (${receipt.receiptCode})`,
      `Titular: ${receipt.holderName} · ${receipt.businessActivity}`,
      `Contato: ${receipt.holderPhone}`,
      `Emitido em: ${formattedDate} às ${formattedTime}`,
      ``,
      `CONSTÂNCIA (últimos ${receipt.periodDays} dias):`,
      `- Dias com trabalho ativo: ${receipt.metrics.activeDays} de ${receipt.periodDays} dias (${receipt.metrics.consistencyRate}%)`,
      `- Entradas Brutas: ${formatBRL(receipt.metrics.grossProductionInflows)}`,
      `- Reposição de Insumos: ${formatBRL(receipt.metrics.productionCosts)}`,
      `- Despesas da Casa: ${formatBRL(receipt.metrics.familyOutflows)}`,
      `- Sobra Mensal Livre (Sobra Segura): ${formatBRL(receipt.metrics.monthlySafeSurplus)}`,
      ``,
      `LIMITE PROTETIVO DE PARCELA:`,
      `- Teto seguro recomendado (40%): ${formatBRL(safeLimit)}/mês`,
      `- Cenário confrontado: ${receipt.simulation.installmentCount}x de ${formatBRL(receipt.simulation.proposedInstallment)}`,
      `- Diagnóstico: ${receipt.simulation.headline}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="px-4 sm:px-6 pt-5 pb-28 space-y-5">
      {/* Top Bar (hidden on print) */}
      <header className="flex items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToSimulator}
            aria-label="Voltar ao simulador"
            className="min-w-[44px] min-h-[44px] rounded-[12px] bg-white border border-[#E7E2D8] flex items-center justify-center text-[#19272E] hover:bg-[#F2EFE9] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="text-[20px] leading-[1.2] font-medium text-[#19272E]">
              Rastro Probatório
            </h1>
            <p className="text-[13px] text-[#4F616B]">
              Comprovante pronto para apresentar ou guardar
            </p>
          </div>
        </div>
      </header>

      {/* Auditable Document */}
      <article
        aria-label="Comprovante de capacidade de pagamento e respiro"
        className="rounded-[16px] bg-white border-[1.5px] border-[#19272E]/20 overflow-hidden"
      >
        {/* Document Header */}
        <div className="p-5 bg-[#19272E] text-white space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#EBF5F0]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Respiro Seguro · Comprovante
            </span>
            <span className="text-[13px] font-medium tabular-nums text-white/85">
              {receipt.receiptCode}
            </span>
          </div>
          <h2 className="text-[20px] font-semibold leading-[1.25]">
            Atestado de Constância e Sobra Livre
          </h2>
          <p className="text-[13px] text-white/75 tabular-nums">
            Emitido em {formattedDate} às {formattedTime} · Dados locais do titular
          </p>
        </div>

        {/* Holder Details */}
        <div className="p-5 border-b border-[#E7E2D8] space-y-1">
          <p className="text-[13px] text-[#4F616B]">Empreendedora titular</p>
          <p className="text-[17px] font-semibold text-[#19272E]">
            {receipt.holderName} · {receipt.businessActivity}
          </p>
          <p className="text-[14px] text-[#4F616B] tabular-nums">
            Telefone verificado no aparelho: {receipt.holderPhone}
          </p>
        </div>

        {/* Proven Consistency Metrics */}
        <div className="p-5 border-b border-[#E7E2D8] space-y-3">
          <h3 className="text-[14px] font-semibold text-[#19272E]">
            Métricas comprovadas ({receipt.periodDays} dias)
          </h3>

          <div className="space-y-2.5 text-[14px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#4F616B]">Ritmo de trabalho</span>
              <span className="font-semibold text-[#19272E] tabular-nums">
                {receipt.metrics.activeDays} de {receipt.periodDays} dias (
                {receipt.metrics.consistencyRate}%)
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[#4F616B]">Entradas do negócio</span>
              <span className="font-semibold text-[#19272E] tabular-nums">
                {formatBRL(receipt.metrics.grossProductionInflows)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[#4F616B]">Custos de insumos e produção</span>
              <span className="font-semibold text-[#19272E] tabular-nums">
                {formatBRL(receipt.metrics.productionCosts)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[#4F616B]">Sustento da família (Casa)</span>
              <span className="font-semibold text-[#19272E] tabular-nums">
                {formatBRL(receipt.metrics.familyOutflows)}
              </span>
            </div>
          </div>

          <div className="mt-2 p-4 rounded-[12px] bg-[#EBF5F0] border border-[#226D54]/30 flex items-center justify-between gap-3">
            <div>
              <span className="block text-[13px] font-medium text-[#226D54]">
                Sobra Mensal Livre (Sobra Segura)
              </span>
              <span className="block text-[12px] text-[#4F616B] tabular-nums">
                Teto de parcela saudável (40%): {formatBRL(safeLimit)}
              </span>
            </div>
            <span className="text-[22px] font-semibold text-[#226D54] tabular-nums whitespace-nowrap">
              {formatBRL(receipt.metrics.monthlySafeSurplus)}
            </span>
          </div>
        </div>

        {/* Confronted Credit Scenario */}
        <div className="p-5 space-y-3">
          <h3 className="text-[14px] font-semibold text-[#19272E]">
            Cenário de parcela confrontado
          </h3>

          <div className="flex items-center justify-between text-[14px]">
            <span className="text-[#4F616B]">Proposta avaliada</span>
            <span className="font-semibold text-[#19272E] tabular-nums">
              {receipt.simulation.installmentCount}x de{' '}
              {formatBRL(receipt.simulation.proposedInstallment)}
            </span>
          </div>

          <div
            className={`p-3.5 rounded-[12px] border text-[14px] ${
              isSafeDecision
                ? 'bg-[#EBF5F0] border-[#226D54] text-[#226D54]'
                : receipt.simulation.riskLevel === 'caution'
                ? 'bg-[#FEF7EC] border-[#D97706] text-[#92400E]'
                : 'bg-[#FDF2F2] border-[#BA2D2D] text-[#BA2D2D]'
            }`}
          >
            <p className="font-semibold">{receipt.simulation.headline}</p>
            <p className="mt-1 text-[13px] text-[#19272E]">
              {receipt.simulation.guidance}
            </p>
          </div>

          <p className="text-[12px] leading-[1.45] text-[#4F616B]">
            Este comprovante reflete os registros feitos pela titular em seu aparelho, demonstrando capacidade real de pagamento sem comprometer insumos de trabalho nem despesas básicas da família.
          </p>
        </div>
      </article>

      {/* Actions (hidden on print) */}
      <div className="space-y-3 no-print">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="h-[52px] px-4 rounded-[12px] bg-[#19272E] hover:bg-[#23353E] text-white text-[14px] font-medium flex items-center justify-center gap-2 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Resumo copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copiar resumo</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="h-[52px] px-4 rounded-[12px] bg-white border border-[#E7E2D8] hover:bg-[#F2EFE9] text-[#19272E] text-[14px] font-medium flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Imprimir / PDF</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onBackToSimulator}
            className="h-[48px] px-4 rounded-[12px] bg-[#F2EFE9] hover:bg-[#E7E2D8] text-[#19272E] text-[14px] font-medium flex items-center justify-center gap-2 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            <span>Ajustar parcela</span>
          </button>

          <button
            type="button"
            onClick={onBackToHome}
            className="h-[48px] px-4 rounded-[12px] bg-[#C85A32] hover:bg-[#B24E29] text-white text-[14px] font-medium flex items-center justify-center cursor-pointer"
          >
            Voltar aos potes
          </button>
        </div>
      </div>
    </div>
  );
};
