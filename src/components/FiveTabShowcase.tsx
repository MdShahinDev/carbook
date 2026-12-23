import React, { useMemo, useState } from 'react';
import {
  Home,
  BarChart3,
  PlusCircle,
  History,
  Settings,
  Check,
  FileText,
  Search,
  Fuel,
  Car,
  Wrench,
  Lock,
  Cloud,
  Languages,
  Bell,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CATEGORY_BREAKDOWN,
  DEMO_TRANSACTIONS,
  SHOWCASE_TABS,
  type ShowcaseTab,
} from '../data/carbookData';
import {
  filterTransactions,
  formatBdt,
  type Language,
  type TransactionType,
} from '../utils/carbookFormat';

interface FiveTabShowcaseProps {
  lang: Language;
}

const TAB_ICONS: Record<ShowcaseTab['id'], React.ReactNode> = {
  home: <Home className="w-4 h-4" aria-hidden="true" />,
  reports: <BarChart3 className="w-4 h-4" aria-hidden="true" />,
  add: <PlusCircle className="w-4 h-4" aria-hidden="true" />,
  history: <History className="w-4 h-4" aria-hidden="true" />,
  settings: <Settings className="w-4 h-4" aria-hidden="true" />,
};

export const FiveTabShowcase: React.FC<FiveTabShowcaseProps> = ({ lang }) => {
  const [activeTabId, setActiveTabId] = useState<ShowcaseTab['id']>('home');
  const [historyQuery, setHistoryQuery] = useState('');
  const [historyType, setHistoryType] = useState<'all' | TransactionType>('all');
  const [addMode, setAddMode] = useState<TransactionType>('expense');

  const activeTab = useMemo(
    () => SHOWCASE_TABS.find((t) => t.id === activeTabId) ?? SHOWCASE_TABS[0],
    [activeTabId]
  );

  const filteredHistory = useMemo(
    () => filterTransactions(DEMO_TRANSACTIONS, historyQuery, historyType).slice(0, 4),
    [historyQuery, historyType]
  );

  return (
    <section id="features" className="scroll-mt-24 py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0E9F6E]">
            {lang === 'en' ? 'Five focused tabs' : 'পাঁচটি সহজ ট্যাব'}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#1F2937] tracking-tight">
            {lang === 'en'
              ? 'Everything a vehicle owner needs, right along the bottom bar'
              : 'একজন গাড়ি মালিকের যা দরকার, সবই নিচের একটি বারে'}
          </h2>
          <p className="mt-3 text-base text-[#525F70] leading-relaxed">
            {lang === 'en'
              ? 'No cluttered menus or accounting jargon. Tap any tab below to preview how CarBook keeps daily tracking fast and calm.'
              : 'কোনো জটিল মেনু নেই। নিচের যেকোনো ট্যাবে ক্লিক করে দেখুন কারবুক কীভাবে প্রতিদিনের হিসাব সহজ রাখে।'}
          </p>
        </div>

        {/* Interactive 5-Tab Bar */}
        <div
          role="tablist"
          aria-label="CarBook 5 bottom navigation tabs"
          className="mt-10 flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#EFECE6] overflow-x-auto max-w-full sm:inline-flex"
        >
          {SHOWCASE_TABS.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTabId(tab.id)}
                className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'bn' ? 'font-bn' : ''
                } ${
                  isActive
                    ? 'text-[#059669]'
                    : 'text-[#525F70] hover:text-[#1F2937]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-showcase-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#FFFDF9] rounded-xl shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  {TAB_ICONS[tab.id]}
                  <span>{lang === 'en' ? tab.labelEn : tab.labelBn}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Showcase Panel */}
        <div className="mt-6 rounded-3xl bg-[#FFFDF9] border border-[#1F2937]/8 warm-shadow overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center"
            >
              {/* Left Copy */}
              <div className="lg:col-span-5 space-y-5">
                <h3 className={`text-2xl sm:text-[1.75rem] font-bold text-[#1F2937] tracking-tight ${lang === 'bn' ? 'font-bn' : ''}`}>
                  {lang === 'en' ? activeTab.headlineEn : activeTab.headlineBn}
                </h3>
                <p className={`text-[15px] text-[#525F70] leading-relaxed ${lang === 'bn' ? 'font-bn' : ''}`}>
                  {lang === 'en' ? activeTab.descEn : activeTab.descBn}
                </p>
                <ul className="space-y-3 pt-1">
                  {(lang === 'en' ? activeTab.bulletsEn : activeTab.bulletsBn).map((bullet) => (
                    <li
                      key={bullet}
                      className={`flex items-start gap-3 text-sm text-[#374151] ${lang === 'bn' ? 'font-bn' : ''}`}
                    >
                      <span className="w-5 h-5 rounded-full bg-[#0E9F6E]/12 text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Interactive Visual Preview */}
              <div className="lg:col-span-7">
                {activeTab.id === 'home' && (
                  <div className="rounded-2xl bg-[#FAF9F6] border border-[#1F2937]/8 p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1F2937]/8">
                      <div>
                        <p className="text-xs font-medium text-[#525F70]">December 2026 Summary</p>
                        <p className="text-2xl font-bold text-[#1F2937] tabular-nums">
                          {formatBdt(27190, lang)} <span className="text-sm font-medium text-[#059669]">Net Profit</span>
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#525F70]">
                        Today · Mon–Sun Weekly · Monthly
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 sm:gap-4">
                      <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#1F2937]/6">
                        <p className="text-xs text-[#525F70]">Today</p>
                        <p className="mt-1 text-lg font-bold text-[#059669] tabular-nums">
                          {formatBdt(3750, lang, { showSign: true })}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#1F2937]/6">
                        <p className="text-xs text-[#525F70]">This Week</p>
                        <p className="mt-1 text-lg font-bold text-[#059669] tabular-nums">
                          {formatBdt(5690, lang, { showSign: true })}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#1F2937]/6">
                        <p className="text-xs text-[#525F70]">This Month</p>
                        <p className="mt-1 text-lg font-bold text-[#1F2937] tabular-nums">
                          {formatBdt(27190, lang, { showSign: true })}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab.id === 'reports' && (
                  <div className="rounded-2xl bg-[#FAF9F6] border border-[#1F2937]/8 p-5 sm:p-6 space-y-5">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3.5 rounded-xl bg-[#FFFDF9] border border-[#1F2937]/6">
                        <p className="text-[11px] text-[#525F70]">Avg Daily Income</p>
                        <p className="mt-1 text-base font-bold text-[#059669] tabular-nums">
                          {formatBdt(1615, lang)}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#FFFDF9] border border-[#1F2937]/6">
                        <p className="text-[11px] text-[#525F70]">Avg Daily Expense</p>
                        <p className="mt-1 text-base font-bold text-[#E11D48] tabular-nums">
                          {formatBdt(709, lang)}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#FFFDF9] border border-[#1F2937]/6">
                        <p className="text-[11px] text-[#525F70]">Highest Income</p>
                        <p className="mt-1 text-base font-bold text-[#1F2937] tabular-nums">
                          {formatBdt(6100, lang)}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#FFFDF9] border border-[#1F2937]/6">
                        <p className="text-[11px] text-[#525F70]">Highest Expense</p>
                        <p className="mt-1 text-base font-bold text-[#1F2937] tabular-nums">
                          {formatBdt(3400, lang)}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {CATEGORY_BREAKDOWN.map((cat) => (
                        <div key={cat.nameEn} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className={`font-medium text-[#374151] ${lang === 'bn' ? 'font-bn' : ''}`}>
                              {lang === 'en' ? cat.nameEn : cat.nameBn}
                            </span>
                            <span className="tabular-nums text-[#525F70]">
                              {formatBdt(cat.amount, lang)} ({cat.pct}%)
                            </span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-[#EFECE6] overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{ width: `${cat.pct}%`, backgroundColor: cat.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F2937]/8">
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-[#0284C7]">
                        <FileText className="w-4 h-4" aria-hidden="true" />
                        Multi-page PDF Export ready in English &amp; বাংলা
                      </span>
                      <span className="text-xs text-[#6B7280]">WhatsApp · Email · Print</span>
                    </div>
                  </div>
                )}

                {activeTab.id === 'add' && (
                  <div className="rounded-2xl bg-[#FAF9F6] border border-[#1F2937]/8 p-5 sm:p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#EFECE6] max-w-[260px]">
                      <button
                        type="button"
                        onClick={() => setAddMode('income')}
                        className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          addMode === 'income'
                            ? 'bg-[#0E9F6E] text-white shadow-sm'
                            : 'text-[#525F70] hover:text-[#1F2937]'
                        }`}
                      >
                        {lang === 'en' ? 'Income' : 'আয়'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddMode('expense')}
                        className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          addMode === 'expense'
                            ? 'bg-[#E11D48] text-white shadow-sm'
                            : 'text-[#525F70] hover:text-[#1F2937]'
                        }`}
                      >
                        {lang === 'en' ? 'Expense' : 'ব্যয়'}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {(addMode === 'income'
                        ? [
                            { en: 'Daily Rent', bn: 'দৈনিক ভাড়া', icon: Car },
                            { en: 'Monthly Rent', bn: 'মাসিক ভাড়া', icon: Car },
                            { en: 'Trip Income', bn: 'ট্রিপ আয়', icon: Car },
                            { en: 'Airport Drop', bn: 'এয়ারপোর্ট ড্রপ', icon: Car },
                            { en: 'Highway Charter', bn: 'হাইওয়ে ভাড়া', icon: Car },
                            { en: '+ Custom', bn: '+ কাস্টম', icon: PlusCircle },
                          ]
                        : [
                            { en: 'Fuel / Octane', bn: 'জ্বালানি', icon: Fuel },
                            { en: 'Driver Salary', bn: 'ড্রাইভার বেতন', icon: Car },
                            { en: 'Servicing', bn: 'সার্ভিসিং', icon: Wrench },
                            { en: 'Parking & Toll', bn: 'পার্কিং ও টোল', icon: Car },
                            { en: 'Tax / Fitness', bn: 'ট্যাক্স / ফিটনেস', icon: FileText },
                            { en: '+ Custom', bn: '+ কাস্টম', icon: PlusCircle },
                          ]
                      ).map((cat) => {
                        const Icon = cat.icon;
                        return (
                          <div
                            key={cat.en}
                            className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FFFDF9] border border-[#1F2937]/8 text-xs font-semibold text-[#1F2937]"
                          >
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                addMode === 'income' ? 'text-[#0E9F6E]' : 'text-[#E11D48]'
                              }`}
                              aria-hidden="true"
                            />
                            <span className={lang === 'bn' ? 'font-bn' : ''}>
                              {lang === 'en' ? cat.en : cat.bn}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525F70]">
                      <span className="tabular-nums">Example: ৳1,250.50 (2-decimal accuracy)</span>
                      <span>Timestamped in Asia/Dhaka time</span>
                    </div>
                  </div>
                )}

                {activeTab.id === 'history' && (
                  <div className="rounded-2xl bg-[#FAF9F6] border border-[#1F2937]/8 p-5 sm:p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <label className="relative flex-1">
                        <span className="sr-only">Search sample transactions in English or Bengali</span>
                        <Search
                          className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2"
                          aria-hidden="true"
                        />
                        <input
                          type="text"
                          value={historyQuery}
                          onChange={(e) => setHistoryQuery(e.target.value)}
                          placeholder={
                            lang === 'en'
                              ? 'Try searching "Fuel", "Airport", or "জ্বালানি"...'
                              : 'খুঁজুন "জ্বালানি", "ভাড়া", বা "Fuel"...'
                          }
                          className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-[#FFFDF9] border border-[#1F2937]/12 text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0E9F6E]"
                        />
                      </label>
                      <div className="inline-flex p-1 rounded-xl bg-[#EFECE6] shrink-0">
                        {(['all', 'income', 'expense'] as const).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setHistoryType(t)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize cursor-pointer ${
                              historyType === t
                                ? 'bg-[#FFFDF9] text-[#1F2937] shadow-sm'
                                : 'text-[#525F70]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      {filteredHistory.length === 0 ? (
                        <p className="py-6 text-center text-sm text-[#6B7280]">
                          No matching sample records found. Try clearing the search box.
                        </p>
                      ) : (
                        filteredHistory.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#FFFDF9] border border-[#1F2937]/6"
                          >
                            <div className="min-w-0">
                              <p className={`text-sm font-semibold text-[#1F2937] truncate ${lang === 'bn' ? 'font-bn' : ''}`}>
                                {lang === 'en' ? item.categoryEn : item.categoryBn}
                              </p>
                              <p className={`text-xs text-[#6B7280] truncate ${lang === 'bn' ? 'font-bn' : ''}`}>
                                {lang === 'en' ? item.noteEn : item.noteBn} · {item.dateIso}
                              </p>
                            </div>
                            <span
                              className={`text-sm font-bold tabular-nums shrink-0 ${
                                item.type === 'income' ? 'text-[#059669]' : 'text-[#E11D48]'
                              }`}
                            >
                              {formatBdt(
                                item.type === 'income' ? item.amount : -item.amount,
                                lang,
                                { showSign: true }
                              )}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {activeTab.id === 'settings' && (
                  <div className="rounded-2xl bg-[#FAF9F6] border border-[#1F2937]/8 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      {
                        icon: Car,
                        color: 'text-[#0E9F6E] bg-[#0E9F6E]/10',
                        title: 'Vehicle Profile',
                        sub: 'Toyota Corolla Axio · Dhaka Metro-Ga 34-8912',
                      },
                      {
                        icon: Bell,
                        color: 'text-[#B45309] bg-[#F59E0B]/15',
                        title: 'Expiry Alerts',
                        sub: '30, 7, 1, and 0 days before renewal',
                      },
                      {
                        icon: Languages,
                        color: 'text-[#0284C7] bg-[#0284C7]/12',
                        title: 'App Language',
                        sub: 'Switch instantly between English & বাংলা',
                      },
                      {
                        icon: Lock,
                        color: 'text-[#BE123C] bg-[#E11D48]/10',
                        title: 'PIN & Fingerprint',
                        sub: '4/6-digit PIN + biometric lock',
                      },
                      {
                        icon: Cloud,
                        color: 'text-[#0284C7] bg-[#0284C7]/12',
                        title: 'Google Drive Backup',
                        sub: 'Encrypted private folder · 30-day history',
                      },
                      {
                        icon: FileText,
                        color: 'text-[#059669] bg-[#0E9F6E]/10',
                        title: 'Custom Categories',
                        sub: 'Add your own income or expense labels',
                      },
                    ].map((row) => {
                      const Icon = row.icon;
                      return (
                        <div
                          key={row.title}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FFFDF9] border border-[#1F2937]/6"
                        >
                          <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${row.color}`}>
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1F2937]">{row.title}</p>
                            <p className="text-xs text-[#6B7280] leading-snug mt-0.5">{row.sub}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
