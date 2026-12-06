import type { Transaction, UserProfile } from '../types/respiro';
import { shiftDaysISO } from '../utils/finance';

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: 'Maria',
  phone: '(11) 98765-4321',
  businessName: 'Trufas & Doces da Maria',
  city: 'São Paulo, SP',
};

/**
 * Generates an auditable 90-day ledger anchored to the current date.
 * The trailing 30 days reconcile strictly to:
 * - Entradas Produção: R$ 4.600,00
 * - Pote da Produção (Insumos e despesas): R$ 2.450,00
 * - Pote da Família (Comida e contas da casa): R$ 1.600,00
 * - Sobra Segura (Respiro Livre): R$ 550,00
 * - Dias ativos nos últimos 30 dias: 24 dias
 */
export function buildSeedTransactions(referenceDate: Date = new Date()): Transaction[] {
  const entries: Array<{
    daysAgo: number;
    title: string;
    amount: number;
    type: 'income' | 'expense';
    pot: 'production' | 'family';
    timeLabel: string;
  }> = [
    // Today (Day 0) — shown in Home daily feed
    { daysAgo: 0, title: 'Venda de trufas na praça', amount: 185, type: 'income', pot: 'production', timeLabel: '10:40' },
    { daysAgo: 0, title: 'Chocolate e creme de leite', amount: 95, type: 'expense', pot: 'production', timeLabel: '09:15' },
    { daysAgo: 0, title: 'Sacolão e arroz da semana', amount: 70, type: 'expense', pot: 'family', timeLabel: '08:20' },

    // Trailing 30 days (Days 1..29) — 24 distinct active days total including day 0
    { daysAgo: 1, title: 'Encomenda caixinhas de brigadeiro', amount: 240, type: 'income', pot: 'production', timeLabel: '16:30' },
    { daysAgo: 1, title: 'Conta de luz da casa', amount: 145, type: 'expense', pot: 'family', timeLabel: '11:10' },
    { daysAgo: 2, title: 'Vendas no ponto de ônibus', amount: 195, type: 'income', pot: 'production', timeLabel: '17:45' },
    { daysAgo: 2, title: 'Embalagens e forminhas', amount: 110, type: 'expense', pot: 'production', timeLabel: '13:05' },
    { daysAgo: 3, title: 'Trufas e cones recheados', amount: 210, type: 'income', pot: 'production', timeLabel: '15:20' },
    { daysAgo: 4, title: 'Feira livre da família', amount: 130, type: 'expense', pot: 'family', timeLabel: '10:00' },
    { daysAgo: 5, title: 'Venda para salão de beleza', amount: 260, type: 'income', pot: 'production', timeLabel: '14:50' },
    { daysAgo: 5, title: 'Leite condensado (atacado)', amount: 320, type: 'expense', pot: 'production', timeLabel: '09:30' },
    { daysAgo: 6, title: 'Doces de pote no bairro', amount: 175, type: 'income', pot: 'production', timeLabel: '16:15' },

    { daysAgo: 8, title: 'Encomenda aniversário escola', amount: 340, type: 'income', pot: 'production', timeLabel: '18:00' },
    { daysAgo: 8, title: 'Gás de cozinha da casa', amount: 115, type: 'expense', pot: 'family', timeLabel: '11:40' },
    { daysAgo: 9, title: 'Cacau e manteiga extra', amount: 285, type: 'expense', pot: 'production', timeLabel: '10:25' },
    { daysAgo: 10, title: 'Vendas na porta da clínica', amount: 230, type: 'income', pot: 'production', timeLabel: '15:40' },
    { daysAgo: 12, title: 'Supermercado mensal (parte 1)', amount: 280, type: 'expense', pot: 'family', timeLabel: '17:10' },
    { daysAgo: 12, title: 'Trufas variadas (feira)', amount: 290, type: 'income', pot: 'production', timeLabel: '13:30' },
    { daysAgo: 13, title: 'Farinha, ovos e açúcar', amount: 215, type: 'expense', pot: 'production', timeLabel: '09:05' },
    { daysAgo: 14, title: 'Encomenda café da tarde', amount: 220, type: 'income', pot: 'production', timeLabel: '16:00' },

    { daysAgo: 16, title: 'Aluguel e água da casa', amount: 480, type: 'expense', pot: 'family', timeLabel: '08:50' },
    { daysAgo: 17, title: 'Vendas centro comercial', amount: 310, type: 'income', pot: 'production', timeLabel: '17:20' },
    { daysAgo: 18, title: 'Reposição de chocolate nobre', amount: 390, type: 'expense', pot: 'production', timeLabel: '10:15' },
    { daysAgo: 19, title: 'Kit festa 50 docinhos', amount: 275, type: 'income', pot: 'production', timeLabel: '14:40' },
    { daysAgo: 21, title: 'Material escolar e lanche', amount: 120, type: 'expense', pot: 'family', timeLabel: '12:30' },
    { daysAgo: 21, title: 'Trufas na saída do metrô', amount: 250, type: 'income', pot: 'production', timeLabel: '18:10' },
    { daysAgo: 22, title: 'Caixas térmicas e etiquetas', amount: 265, type: 'expense', pot: 'production', timeLabel: '11:00' },
    { daysAgo: 24, title: 'Encomenda igreja do bairro', amount: 360, type: 'income', pot: 'production', timeLabel: '15:55' },
    { daysAgo: 26, title: 'Supermercado mensal (parte 2)', amount: 260, type: 'expense', pot: 'family', timeLabel: '16:45' },
    { daysAgo: 26, title: 'Vendas avulsas sexta-feira', amount: 280, type: 'income', pot: 'production', timeLabel: '17:35' },
    { daysAgo: 27, title: 'Gás industrial e insumos', amount: 440, type: 'expense', pot: 'production', timeLabel: '09:40' },
    { daysAgo: 28, title: 'Doces para escritório', amount: 390, type: 'income', pot: 'production', timeLabel: '14:15' },
    { daysAgo: 29, title: 'Insumos de cobertura', amount: 330, type: 'expense', pot: 'production', timeLabel: '10:50' },
    { daysAgo: 29, title: 'Bolo de pote e trufas', amount: 390, type: 'income', pot: 'production', timeLabel: '16:25' },

    // Days 30..89 (Month 2 and Month 3 history for 90-day consistency audit)
    { daysAgo: 32, title: 'Vendas da semana (centro)', amount: 640, type: 'income', pot: 'production', timeLabel: '17:00' },
    { daysAgo: 34, title: 'Atacado de chocolates', amount: 420, type: 'expense', pot: 'production', timeLabel: '10:15' },
    { daysAgo: 36, title: 'Despesas da casa', amount: 390, type: 'expense', pot: 'family', timeLabel: '11:30' },
    { daysAgo: 39, title: 'Encomenda festa infantil', amount: 580, type: 'income', pot: 'production', timeLabel: '15:20' },
    { daysAgo: 42, title: 'Embalagens e leite condensado', amount: 360, type: 'expense', pot: 'production', timeLabel: '09:45' },
    { daysAgo: 44, title: 'Vendas ponto fixo', amount: 520, type: 'income', pot: 'production', timeLabel: '18:05' },
    { daysAgo: 46, title: 'Aluguel e mercado', amount: 620, type: 'expense', pot: 'family', timeLabel: '10:00' },
    { daysAgo: 49, title: 'Trufas e cones semana', amount: 710, type: 'income', pot: 'production', timeLabel: '16:40' },
    { daysAgo: 52, title: 'Insumos de confeitaria', amount: 480, type: 'expense', pot: 'production', timeLabel: '13:20' },
    { daysAgo: 55, title: 'Contas e feira da casa', amount: 410, type: 'expense', pot: 'family', timeLabel: '11:15' },
    { daysAgo: 58, title: 'Encomendas fim de semana', amount: 890, type: 'income', pot: 'production', timeLabel: '17:30' },
    { daysAgo: 61, title: 'Vendas semana comercial', amount: 780, type: 'income', pot: 'production', timeLabel: '16:10' },
    { daysAgo: 64, title: 'Reposição estoque mensal', amount: 590, type: 'expense', pot: 'production', timeLabel: '09:50' },
    { daysAgo: 67, title: 'Aluguel e energia casa', amount: 560, type: 'expense', pot: 'family', timeLabel: '10:30' },
    { daysAgo: 70, title: 'Encomenda evento bairro', amount: 920, type: 'income', pot: 'production', timeLabel: '15:00' },
    { daysAgo: 73, title: 'Vendas diárias praça', amount: 650, type: 'income', pot: 'production', timeLabel: '17:45' },
    { daysAgo: 76, title: 'Ingredientes e potes', amount: 540, type: 'expense', pot: 'production', timeLabel: '11:20' },
    { daysAgo: 79, title: 'Supermercado e farmácia', amount: 480, type: 'expense', pot: 'family', timeLabel: '14:00' },
    { daysAgo: 82, title: 'Kits corporativos doces', amount: 840, type: 'income', pot: 'production', timeLabel: '16:30' },
    { daysAgo: 85, title: 'Insumos e gás produção', amount: 470, type: 'expense', pot: 'production', timeLabel: '10:05' },
    { daysAgo: 88, title: 'Vendas fechamento mês', amount: 790, type: 'income', pot: 'production', timeLabel: '18:00' },
    { daysAgo: 89, title: 'Feira e contas da casa', amount: 340, type: 'expense', pot: 'family', timeLabel: '09:20' },
  ];

  return entries.map((entry, idx) => ({
    id: `seed-${idx + 1}`,
    title: entry.title,
    amount: entry.amount,
    type: entry.type,
    pot: entry.pot,
    dateISO: shiftDaysISO(entry.daysAgo, referenceDate),
    timeLabel: entry.timeLabel,
    source: 'seed',
  }));
}
