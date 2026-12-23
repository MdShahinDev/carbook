import React from 'react';
import { Bell, FileText, Languages, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatBdt, type Language } from '../utils/carbookFormat';
import { UI_COPY } from '../data/carbookData';

interface LanguagePreviewCardProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export const LanguagePreviewCard: React.FC<LanguagePreviewCardProps> = ({
  lang,
  onChangeLang,
}) => {
  const copy = UI_COPY[lang];

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#FFFDF9] border border-[#1F2937]/8 warm-shadow p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy & Pill Toggle */}
            <div className="lg:col-span-5 space-y-5">
              <div className="w-11 h-11 rounded-2xl bg-[#0284C7]/12 text-[#0284C7] flex items-center justify-center">
                <Languages className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className={`text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-tight ${lang === 'bn' ? 'font-bn' : ''}`}>
                {copy.langPreviewTitle}
              </h2>
              <p className={`text-[15px] text-[#525F70] leading-relaxed ${lang === 'bn' ? 'font-bn' : ''}`}>
                {copy.langPreviewSub}
              </p>

              {/* Interactive EN | বাংলা Pill Toggle */}
              <div
                role="group"
                aria-label="Preview language switcher"
                className="inline-flex items-center p-1.5 rounded-full bg-[#EFECE6] border border-[#1F2937]/8"
              >
                <button
                  type="button"
                  onClick={() => onChangeLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    lang === 'en' ? 'text-white' : 'text-[#525F70] hover:text-[#1F2937]'
                  }`}
                >
                  {lang === 'en' && (
                    <motion.span
                      layoutId="lang-preview-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 bg-[#0E9F6E] rounded-full shadow-sm"
                    />
                  )}
                  <span className="relative z-10">English</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLang('bn')}
                  aria-pressed={lang === 'bn'}
                  className={`relative px-5 py-2 rounded-full text-sm font-semibold font-bn transition-colors cursor-pointer whitespace-nowrap ${
                    lang === 'bn' ? 'text-white' : 'text-[#525F70] hover:text-[#1F2937]'
                  }`}
                >
                  {lang === 'bn' && (
                    <motion.span
                      layoutId="lang-preview-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 bg-[#0E9F6E] rounded-full shadow-sm"
                    />
                  )}
                  <span className="relative z-10">বাংলা</span>
                </button>
              </div>
            </div>

            {/* Right Live Translated Preview Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Mini Summary */}
              <div className="sm:col-span-2 p-5 rounded-2xl bg-[#FAF9F6] border border-[#1F2937]/8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className={`text-xs text-[#6B7280] font-medium ${lang === 'bn' ? 'font-bn' : ''}`}>
                    {copy.previewNetBalance} ({lang === 'en' ? 'December' : 'ডিসেম্বর'})
                  </p>
                  <p className={`text-2xl sm:text-3xl font-bold text-[#1F2937] tabular-nums mt-0.5 ${lang === 'bn' ? 'font-bn' : 'font-[Outfit]'}`}>
                    {formatBdt(27190, lang, { showDecimals: true })}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-sm font-semibold tabular-nums">
                  <span className="inline-flex items-center gap-1.5 text-[#059669]">
                    <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
                    <span className={lang === 'bn' ? 'font-bn' : ''}>
                      {formatBdt(48450, lang)}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#E11D48]">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    <span className={lang === 'bn' ? 'font-bn' : ''}>
                      {formatBdt(21260, lang)}
                    </span>
                  </span>
                </div>
              </div>

              {/* Notification Card */}
              <div className="p-5 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/25 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#B45309]">
                  <Bell className="w-4 h-4" aria-hidden="true" />
                  <span className={lang === 'bn' ? 'font-bn' : ''}>
                    {lang === 'en' ? 'Offline Notification' : 'অফলাইন নোটিফিকেশন'}
                  </span>
                </div>
                <p className={`text-sm font-bold text-[#1F2937] ${lang === 'bn' ? 'font-bn' : ''}`}>
                  {copy.previewNotifTitle}
                </p>
                <p className={`text-xs text-[#525F70] leading-relaxed ${lang === 'bn' ? 'font-bn' : ''}`}>
                  {copy.previewNotifBody}
                </p>
              </div>

              {/* PDF Export Preview Card */}
              <div className="p-5 rounded-2xl bg-[#0284C7]/8 border border-[#0284C7]/20 space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0369A1]">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span className={lang === 'bn' ? 'font-bn' : ''}>
                    {lang === 'en' ? 'PDF Report Header' : 'পিডিএফ রিপোর্ট শিরোনাম'}
                  </span>
                </div>
                <p className={`text-sm font-bold text-[#1F2937] ${lang === 'bn' ? 'font-bn' : ''}`}>
                  {lang === 'en'
                    ? 'Monthly Vehicle Profit Report'
                    : 'মাসিক গাড়ির লাভ-ক্ষতি রিপোর্ট'}
                </p>
                <p className={`text-xs text-[#525F70] leading-relaxed ${lang === 'bn' ? 'font-bn' : ''}`}>
                  {lang === 'en'
                    ? 'Includes category totals, daily averages & full trip ledger.'
                    : 'খাতভিত্তিক মোট হিসাব, দৈনিক গড় ও পূর্ণাঙ্গ ট্রিপ বিবরণীসহ।'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
