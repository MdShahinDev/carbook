import React, { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Car,
  Lock,
  Plus,
  Minus,
  WifiOff,
  Home,
  BarChart3,
  History,
  Settings,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  calculateSummary,
  computeExpenseRatio,
  formatBdt,
  type CarBookTransaction,
  type Language,
  type SummaryPeriod,
} from '../utils/carbookFormat';
import { INITIAL_VEHICLE, UI_COPY, WEEKLY_BARS } from '../data/carbookData';

interface PhoneMockupProps {
  lang: Language;
  transactions: CarBookTransaction[];
  onQuickAdd: (type: 'income' | 'expense') => void;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  lang,
  transactions,
  onQuickAdd,
}) => {
  const [period, setPeriod] = useState<SummaryPeriod>('today');
  const copy = UI_COPY[lang];

  const summary = useMemo(
    () => calculateSummary(transactions, period),
    [transactions, period]
  );

  const ratio = useMemo(
    () => computeExpenseRatio(summary.totalIncome, summary.totalExpense),
    [summary.totalIncome, summary.totalExpense]
  );

  const recentItems = useMemo(
    () => transactions.filter((t) => t.periodTags.includes(period)).slice(0, 2),
    [transactions, period]
  );

  const maxWeeklyVal = useMemo(
    () => Math.max(...WEEKLY_BARS.map((d) => Math.max(d.income, d.expense))),
    []
  );

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[356px] select-none">
      {/* Subtle floating badge — top left (outside phone frame) */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#FFFDF9] border border-[#1F2937]/10 warm-shadow absolute -left-[126px] xl:-left-[144px] top-20 z-20"
      >
        <span className="w-7 h-7 rounded-lg bg-[#0E9F6E]/12 text-[#0E9F6E] flex items-center justify-center">
          <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold text-[#1F2937] whitespace-nowrap">
          {lang === 'en' ? '100% Offline' : 'সম্পূর্ণ অফলাইন'}
        </span>
      </motion.div>

      {/* Subtle floating badge — bottom right (outside phone frame) */}
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#FFFDF9] border border-[#1F2937]/10 warm-shadow absolute -right-[114px] xl:-right-[132px] bottom-28 z-20"
      >
        <span className="w-7 h-7 rounded-lg bg-[#F59E0B]/15 text-[#B45309] flex items-center justify-center">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold text-[#1F2937] whitespace-nowrap">
          {lang === 'en' ? 'PIN Locked' : 'পিন সুরক্ষিত'}
        </span>
      </motion.div>

      {/* Realistic Smartphone Frame */}
      <div className="relative rounded-[42px] bg-[#1F2937] p-[11px] phone-shadow">
        {/* Camera notch */}
        <div className="mx-auto mb-1.5 h-[18px] w-[96px] rounded-full bg-[#111827] flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#374151]" />
          <span className="w-8 h-1 rounded-full bg-[#374151]" />
        </div>

        {/* App Screen */}
        <div className="rounded-[32px] bg-[#FAF9F6] overflow-hidden flex flex-col">
          {/* Status bar */}
          <div className="px-5 pt-2.5 pb-2 flex items-center justify-between text-[11px] font-semibold text-[#525F70] bg-[#FFFDF9]">
            <span className="tabular-nums">9:41</span>
            <span className="text-[#059669] text-[10px] font-semibold">
              {lang === 'en' ? 'Asia/Dhaka' : 'বাংলাদেশ সময়'}
            </span>
          </div>

          {/* Vehicle Banner */}
          <div className="px-4 pb-3 bg-[#FFFDF9] border-b border-[#1F2937]/6">
            <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#0E9F6E]/8 border border-[#0E9F6E]/15">
              <div className="w-9 h-9 rounded-xl bg-[#0E9F6E] text-white flex items-center justify-center shrink-0">
                <Car className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[12px] font-bold text-[#1F2937] truncate">
                  {INITIAL_VEHICLE.name}
                </p>
                <p className={`text-[10.5px] text-[#059669] font-medium truncate ${lang === 'bn' ? 'font-bn' : ''}`}>
                  {lang === 'en' ? INITIAL_VEHICLE.plateEn : INITIAL_VEHICLE.plateBn}
                </p>
              </div>
            </div>
          </div>

          {/* Dashboard Body */}
          <div className="p-4 space-y-3.5">
            {/* Period Switcher */}
            <div
              role="tablist"
              aria-label="Summary period"
              className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#EFECE6]"
            >
              {(
                [
                  { id: 'today', label: copy.previewToday },
                  { id: 'week', label: copy.previewWeek },
                  { id: 'month', label: copy.previewMonth },
                ] as { id: SummaryPeriod; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={period === item.id}
                  onClick={() => setPeriod(item.id)}
                  className={`py-1.5 text-[11px] font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    lang === 'bn' ? 'font-bn' : ''
                  } ${
                    period === item.id
                      ? 'bg-[#FFFDF9] text-[#1F2937] shadow-sm'
                      : 'text-[#525F70] hover:text-[#1F2937]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Net Balance Card */}
            <div className="rounded-2xl bg-[#0E9F6E] p-4 text-white">
              <p className={`text-[11px] font-medium text-white/85 ${lang === 'bn' ? 'font-bn' : ''}`}>
                {copy.previewNetBalance}
              </p>
              <p
                data-testid="phone-net-balance"
                className={`mt-0.5 text-[28px] leading-tight font-bold tracking-tight tabular-nums ${
                  lang === 'bn' ? 'font-bn' : 'font-[Outfit]'
                }`}
              >
                {formatBdt(summary.netBalance, lang, { showDecimals: true })}
              </p>

              <div className="mt-3 pt-3 border-t border-white/20 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-white/18 flex items-center justify-center shrink-0">
                    <ArrowDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] text-white/80">{copy.previewIncome}</p>
                    <p className="text-[12.5px] font-semibold tabular-nums truncate">
                      {formatBdt(summary.totalIncome, lang)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#E11D48]/85 flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] text-white/80">{copy.previewExpense}</p>
                    <p className="text-[12.5px] font-semibold tabular-nums truncate">
                      {formatBdt(summary.totalExpense, lang)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Income vs Expense Mini Chart */}
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#1F2937]/8 p-3">
              <div className="flex items-center justify-between text-[10.5px] mb-2">
                <span className={`font-semibold text-[#1F2937] ${lang === 'bn' ? 'font-bn' : ''}`}>
                  {lang === 'en' ? 'Income vs Expense' : 'আয় বনাম ব্যয়'}
                </span>
                <span className="text-[#525F70] tabular-nums">
                  {ratio.incomePct}% / {ratio.expensePct}%
                </span>
              </div>

              <div className="h-[58px] flex items-end justify-between gap-1.5 pt-1">
                {WEEKLY_BARS.map((bar) => {
                  const incH = Math.max(14, Math.round((bar.income / maxWeeklyVal) * 44));
                  const expH = Math.max(8, Math.round((bar.expense / maxWeeklyVal) * 44));
                  return (
                    <div key={bar.dayEn} className="flex-1 flex flex-col items-center gap-1">
                      <div className="flex items-end gap-[2px] h-[44px]">
                        <div
                          className="w-[6px] rounded-t-sm bg-[#0E9F6E]"
                          style={{ height: `${incH}px` }}
                        />
                        <div
                          className="w-[6px] rounded-t-sm bg-[#E11D48]/80"
                          style={{ height: `${expH}px` }}
                        />
                      </div>
                      <span className={`text-[8.5px] text-[#6B7280] ${lang === 'bn' ? 'font-bn' : ''}`}>
                        {lang === 'en' ? bar.dayEn.slice(0, 1) : bar.dayBn.slice(0, 2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Action Buttons (Interactive!) */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onQuickAdd('income')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#0E9F6E]/12 hover:bg-[#0E9F6E]/20 text-[#059669] text-[11.5px] font-bold transition-colors cursor-pointer ${
                  lang === 'bn' ? 'font-bn' : ''
                }`}
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.previewAddIncome}</span>
              </button>
              <button
                type="button"
                onClick={() => onQuickAdd('expense')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#E11D48]/10 hover:bg-[#E11D48]/18 text-[#BE123C] text-[11.5px] font-bold transition-colors cursor-pointer ${
                  lang === 'bn' ? 'font-bn' : ''
                }`}
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.previewAddExpense}</span>
              </button>
            </div>

            {/* Recent Entries */}
            <div className="space-y-1.5">
              {recentItems.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FFFDF9] border border-[#1F2937]/6"
                >
                  <div className="min-w-0">
                    <p className={`text-[11px] font-semibold text-[#1F2937] truncate ${lang === 'bn' ? 'font-bn' : ''}`}>
                      {lang === 'en' ? tx.categoryEn : tx.categoryBn}
                    </p>
                    <p className={`text-[9.5px] text-[#6B7280] truncate ${lang === 'bn' ? 'font-bn' : ''}`}>
                      {lang === 'en' ? tx.noteEn : tx.noteBn}
                    </p>
                  </div>
                  <span
                    className={`text-[11.5px] font-bold tabular-nums shrink-0 ${
                      tx.type === 'income' ? 'text-[#059669]' : 'text-[#E11D48]'
                    }`}
                  >
                    {formatBdt(tx.type === 'income' ? tx.amount : -tx.amount, lang, {
                      showSign: true,
                    })}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Tab Bottom Bar Preview */}
          <div className="px-3 py-2.5 bg-[#FFFDF9] border-t border-[#1F2937]/8 grid grid-cols-5 text-center">
            <div className="flex flex-col items-center gap-0.5 text-[#0E9F6E]">
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-[9px] font-semibold">{lang === 'en' ? 'Home' : 'হোম'}</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-[#6B7280]">
              <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-[9px] font-medium">{lang === 'en' ? 'Reports' : 'রিপোর্ট'}</span>
            </div>
            <div className="flex flex-col items-center -mt-4">
              <span className="w-9 h-9 rounded-full bg-[#0E9F6E] text-white flex items-center justify-center shadow-md border-2 border-[#FFFDF9]">
                <Plus className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-[#6B7280]">
              <History className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-[9px] font-medium">{lang === 'en' ? 'History' : 'ইতিহাস'}</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-[#6B7280]">
              <Settings className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-[9px] font-medium">{lang === 'en' ? 'Settings' : 'সেটিংস'}</span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-[#6B7280]">
        {lang === 'en'
          ? 'Interactive preview — tap period tabs or Add buttons inside the phone.'
          : 'ইন্টারেক্টিভ প্রিভিউ — ফোনের ভেতরের বাটনে ট্যাপ করে পরীক্ষা করুন।'}
      </p>
    </div>
  );
};
