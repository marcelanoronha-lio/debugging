import type {
  LoanSimulation,
  ParsedCaptureItem,
  PeriodDays,
  PotType,
  RiskLevel,
  SafetyMetrics,
  Transaction,
  TransactionType,
} from '../types/respiro';

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatBRL(value: number): string {
  return brlFormatter.format(value);
}

export function formatPhoneMask(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function getTodayISO(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function shiftDaysISO(daysAgo: number, referenceDate: Date = new Date()): string {
  const d = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
  d.setDate(d.getDate() - daysAgo);
  return getTodayISO(d);
}

export function calculateSafetyMetrics(
  transactions: Transaction[],
  periodDays: PeriodDays,
  referenceDate: Date = new Date()
): SafetyMetrics {
  const cutoffISO = shiftDaysISO(periodDays - 1, referenceDate);
  const todayISO = getTodayISO(referenceDate);

  let grossProductionInflows = 0;
  let productionCosts = 0;
  let familyOutflows = 0;
  let familyInflows = 0;
  const activeDaySet = new Set<string>();

  for (const tx of transactions) {
    if (tx.dateISO < cutoffISO || tx.dateISO > todayISO) {
      continue;
    }
    activeDaySet.add(tx.dateISO);

    if (tx.pot === 'production') {
      if (tx.type === 'income') {
        grossProductionInflows += tx.amount;
      } else {
        productionCosts += tx.amount;
      }
    } else {
      if (tx.type === 'expense') {
        familyOutflows += tx.amount;
      } else {
        familyInflows += tx.amount;
      }
    }
  }

  const netFamilyWithdrawal = Math.max(0, familyOutflows - familyInflows);
  const safeSurplus = Number(
    (grossProductionInflows - productionCosts - netFamilyWithdrawal).toFixed(2)
  );
  const monthlySafeSurplus =
    periodDays === 30
      ? safeSurplus
      : Number(((safeSurplus / periodDays) * 30).toFixed(2));

  const activeDays = activeDaySet.size;
  const consistencyRate = Math.min(100, Math.round((activeDays / periodDays) * 100));
  const isReadyForFairCredit = activeDays >= Math.ceil(periodDays * 0.5) && safeSurplus > 0;

  return {
    periodDays,
    grossProductionInflows: Number(grossProductionInflows.toFixed(2)),
    productionCosts: Number(productionCosts.toFixed(2)),
    familyOutflows: Number(netFamilyWithdrawal.toFixed(2)),
    safeSurplus,
    monthlySafeSurplus,
    activeDays,
    consistencyRate,
    isReadyForFairCredit,
  };
}

export function evaluateLoanSimulation(
  monthlySurplusAnchor: number,
  proposedInstallment: number,
  installmentCount: number,
  isApprovedByUser: boolean = false
): LoanSimulation {
  const safeAnchor = Math.max(0, monthlySurplusAnchor);
  const cleanInstallment = Math.max(0, proposedInstallment);

  if (safeAnchor <= 0) {
    return {
      monthlySurplusAnchor: 0,
      proposedInstallment: cleanInstallment,
      installmentCount,
      commitmentRatio: 1,
      remainingBuffer: -cleanInstallment,
      riskLevel: 'danger',
      headline: 'Sem respiro livre neste momento.',
      guidance:
        'Suas despesas estão empatando com suas entradas. Não assuma nenhuma parcela agora até recuperar sua sobra mensal.',
      isApprovedByUser,
    };
  }

  const commitmentRatio = cleanInstallment / safeAnchor;
  const remainingBuffer = Number((safeAnchor - cleanInstallment).toFixed(2));

  let riskLevel: RiskLevel = 'safe';
  let headline = 'Parcela segura dentro do seu respiro.';
  let guidance = `Após pagar ${formatBRL(cleanInstallment)}, ainda sobram ${formatBRL(
    remainingBuffer
  )} livres todo mês para você e seus imprevistos.`;

  if (commitmentRatio > 0.7) {
    riskLevel = 'danger';
    headline = 'Armadilha que engole o lucro. Rejeite essa proposta.';
    guidance =
      remainingBuffer >= 0
        ? `Essa parcela toma ${Math.round(
            commitmentRatio * 100
          )}% do seu respiro e deixa apenas ${formatBRL(
            remainingBuffer
          )} para todo o mês. Qualquer imprevisto tira dinheiro da comida ou dos insumos.`
        : `Essa parcela passa em ${formatBRL(
            Math.abs(remainingBuffer)
          )} da sua sobra real. Aceitar isso compromete as contas da sua casa.`;
  } else if (commitmentRatio > 0.4) {
    riskLevel = 'caution';
    headline = 'Atenção: margem apertada para imprevistos.';
    guidance = `A parcela ocupa ${Math.round(
      commitmentRatio * 100
    )}% da sua sobra segura. Restam ${formatBRL(
      remainingBuffer
    )} no mês — tente negociar um valor menor para proteger seu negócio.`;
  }

  return {
    monthlySurplusAnchor: safeAnchor,
    proposedInstallment: cleanInstallment,
    installmentCount,
    commitmentRatio,
    remainingBuffer,
    riskLevel,
    headline,
    guidance,
    isApprovedByUser,
  };
}

const FAMILY_KEYWORDS = [
  'remédio',
  'remedio',
  'farmácia',
  'farmacia',
  'comida',
  'mercado',
  'supermercado',
  'feira',
  'aluguel',
  'casa',
  'luz',
  'água',
  'agua',
  'gás',
  'gas',
  'escola',
  'filho',
  'filha',
  'família',
  'familia',
  'roupa',
  'médico',
  'medico',
  'pão',
  'pao',
  'leite',
  'internet casa',
];

const PRODUCTION_EXPENSE_KEYWORDS = [
  'insumo',
  'insumos',
  'chocolate',
  'leite condensado',
  'farinha',
  'açúcar',
  'acucar',
  'embalagem',
  'caixinha',
  'etiqueta',
  'forno',
  'material',
  'mercadoria',
  'estoque',
  'frete',
  'entrega',
  'motoboy',
  'matéria',
  'materia',
  'reposição',
  'reposicao',
  'gás do forno',
  'fermento',
  'cacau',
  'manteiga',
];

const INCOME_KEYWORDS = [
  'vendi',
  'venda',
  'vendas',
  'entrou',
  'entrada',
  'recebi',
  'faturei',
  'encomenda',
  'cliente',
  'pix de',
  'trufa',
  'trufas',
  'bolo',
  'bolos',
  'doce',
  'doces',
  'salgado',
  'salgados',
  'serviço',
  'servico',
  'diária',
  'diaria',
];

const EXPENSE_VERBS = [
  'gastei',
  'paguei',
  'comprei',
  'tirei',
  'saiu',
  'saída',
  'saida',
  'despesa',
  'custou',
  'boleto',
  'conta',
];

function inferTypeAndPot(segment: string): { type: TransactionType; pot: PotType } {
  const lower = segment.toLowerCase();

  const hasExpenseVerb = EXPENSE_VERBS.some((kw) => lower.includes(kw));
  const hasFamilyKeyword = FAMILY_KEYWORDS.some((kw) => lower.includes(kw));
  const hasProdExpenseKeyword = PRODUCTION_EXPENSE_KEYWORDS.some((kw) => lower.includes(kw));
  const hasIncomeKeyword = INCOME_KEYWORDS.some((kw) => lower.includes(kw));

  if (hasFamilyKeyword) {
    return {
      type: lower.includes('recebi') || lower.includes('entrou') ? 'income' : 'expense',
      pot: 'family',
    };
  }

  if (hasProdExpenseKeyword) {
    return {
      type: 'expense',
      pot: 'production',
    };
  }

  if (hasIncomeKeyword && !hasExpenseVerb) {
    return {
      type: 'income',
      pot: 'production',
    };
  }

  if (hasExpenseVerb) {
    return {
      type: 'expense',
      pot: 'production',
    };
  }

  if (lower.trim().startsWith('+')) {
    return { type: 'income', pot: 'production' };
  }
  if (lower.trim().startsWith('-')) {
    return { type: 'expense', pot: 'family' };
  }

  return { type: 'income', pot: 'production' };
}

function cleanLabel(raw: string): string {
  const stripped = raw
    .replace(/(?:r\$\s*)?\d+(?:[.,]\d{1,2})?/gi, ' ')
    .replace(/\b(reais|real|conto|contos|de|da|do|das|dos|no|na|nos|nas|para|pra|com|em|e|vendi|venda|entrou|recebi|gastei|paguei|comprei|tirei|foi|um|uma|uns|umas)\b/gi, ' ')
    .replace(/[+\-:,;.!?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!stripped) return 'Registro rápido';
  return stripped.charAt(0).toUpperCase() + stripped.slice(1);
}

export function parseVoiceTranscript(transcript: string): ParsedCaptureItem[] {
  const trimmed = transcript.trim();
  if (!trimmed) return [];

  // Split compound utterances by common Portuguese conjunctions when multiple values appear
  const rawSegments = trimmed
    .split(/(?:\s+e\s+(?=(?:vendi|gastei|paguei|comprei|entrou|recebi|tirei|r\$|\d))|,|;|\+|\n)/i)
    .map((s) => s.trim())
    .filter(Boolean);

  const items: ParsedCaptureItem[] = [];

  for (let i = 0; i < rawSegments.length; i++) {
    const seg = rawSegments[i];
    const match = seg.match(/(?:r\$\s*)?(\d+(?:[.,]\d{1,2})?)/i);
    if (!match) continue;

    const numericValue = parseFloat(match[1].replace(',', '.'));
    if (!Number.isFinite(numericValue) || numericValue <= 0) continue;

    const { type, pot } = inferTypeAndPot(seg);
    const title = cleanLabel(seg);

    items.push({
      id: `capture-${Date.now()}-${i}`,
      title,
      amount: Number(numericValue.toFixed(2)),
      type,
      pot,
    });
  }

  return items;
}

export function generateReceiptCode(date: Date = new Date()): string {
  const y = String(date.getFullYear()).slice(-2);
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const tail = String(Math.floor(1000 + Math.random() * 9000));
  return `RS-${y}${m}${d}-${tail}`;
}
