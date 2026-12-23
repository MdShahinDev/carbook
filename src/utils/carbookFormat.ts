export type Language = 'en' | 'bn';
export type TransactionType = 'income' | 'expense';
export type SummaryPeriod = 'today' | 'week' | 'month';
export type ExpiryStatus = 'valid' | 'expiring_soon' | 'expired' | 'not_set';

export interface CarBookTransaction {
  id: string;
  type: TransactionType;
  categoryEn: string;
  categoryBn: string;
  noteEn: string;
  noteBn: string;
  amount: number;
  dateIso: string; // YYYY-MM-DD
  timeLabel: string;
  periodTags: SummaryPeriod[];
}

export interface PeriodSummary {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
  count: number;
  avgDailyIncome: number;
  avgDailyExpense: number;
}

export interface ExpiryEvaluation {
  status: ExpiryStatus;
  labelEn: string;
  labelBn: string;
  nextMilestoneDay: number | null;
}

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(input: string): string {
  return input.replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

/**
 * Formats an amount in Bangladeshi Taka (৳) using Indian/South Asian grouping
 * (e.g., 1,24,500.00) with optional 2-decimal precision and Bengali numerals.
 */
export function formatBdt(
  amount: number,
  lang: Language = 'en',
  options: { showDecimals?: boolean; showSign?: boolean } = {}
): string {
  const { showDecimals = false, showSign = false } = options;
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const isNegative = safeAmount < 0;
  const absVal = Math.abs(safeAmount);

  const formattedNumber = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(absVal);

  const localizedDigits = lang === 'bn' ? toBengaliDigits(formattedNumber) : formattedNumber;
  const sign = isNegative ? '−' : showSign && safeAmount > 0 ? '+' : '';
  return `${sign}৳${localizedDigits}`;
}

export function calculateSummary(
  transactions: CarBookTransaction[],
  period: SummaryPeriod
): PeriodSummary {
  const filtered = transactions.filter((tx) => tx.periodTags.includes(period));
  const totalIncome = roundMoney(
    filtered
      .filter((tx) => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0)
  );
  const totalExpense = roundMoney(
    filtered
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + tx.amount, 0)
  );
  const netBalance = roundMoney(totalIncome - totalExpense);
  const dayDivisor = period === 'today' ? 1 : period === 'week' ? 7 : 30;

  return {
    totalIncome,
    totalExpense,
    netBalance,
    count: filtered.length,
    avgDailyIncome: roundMoney(totalIncome / dayDivisor),
    avgDailyExpense: roundMoney(totalExpense / dayDivisor),
  };
}

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function filterTransactions(
  transactions: CarBookTransaction[],
  query: string,
  typeFilter: 'all' | TransactionType = 'all'
): CarBookTransaction[] {
  const trimmed = query.trim().toLowerCase();
  return transactions.filter((tx) => {
    if (typeFilter !== 'all' && tx.type !== typeFilter) {
      return false;
    }
    if (!trimmed) {
      return true;
    }
    const haystack = [
      tx.categoryEn,
      tx.categoryBn,
      tx.noteEn,
      tx.noteBn,
      tx.amount.toString(),
      tx.dateIso,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(trimmed);
  });
}

export const EXPIRY_MILESTONES = [30, 7, 1, 0] as const;

export function getExpiryStatus(daysRemaining: number | null): ExpiryEvaluation {
  if (daysRemaining === null || !Number.isFinite(daysRemaining)) {
    return {
      status: 'not_set',
      labelEn: 'Not Set',
      labelBn: 'সেট করা হয়নি',
      nextMilestoneDay: null,
    };
  }

  if (daysRemaining < 0) {
    return {
      status: 'expired',
      labelEn: 'Expired',
      labelBn: 'মেয়াদ শেষ',
      nextMilestoneDay: null,
    };
  }

  if (daysRemaining <= 30) {
    const nextMilestone =
      EXPIRY_MILESTONES.find((milestone) => milestone <= daysRemaining) ?? 0;
    return {
      status: 'expiring_soon',
      labelEn: 'Expiring Soon',
      labelBn: 'শীঘ্রই শেষ হচ্ছে',
      nextMilestoneDay: nextMilestone,
    };
  }

  return {
    status: 'valid',
    labelEn: 'Valid',
    labelBn: 'বৈধ',
    nextMilestoneDay: 30,
  };
}

export function computeExpenseRatio(income: number, expense: number): {
  incomePct: number;
  expensePct: number;
} {
  const safeIncome = Math.max(0, income);
  const safeExpense = Math.max(0, expense);
  const total = safeIncome + safeExpense;
  if (total === 0) {
    return { incomePct: 50, expensePct: 50 };
  }
  const incomePct = Math.round((safeIncome / total) * 100);
  return {
    incomePct,
    expensePct: 100 - incomePct,
  };
}
