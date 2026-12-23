import React, { useState } from 'react';
import {
  Smartphone,
  ArrowDown,
  WifiOff,
  Languages,
  Banknote,
  CloudCog,
  Fingerprint,
  Lock,
  ShieldCheck,
  Clock,
  Eye,
  KeyRound,
  CheckCircle2,
  ArrowRight,
  Car,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PhoneMockup } from '../components/PhoneMockup';
import { FiveTabShowcase } from '../components/FiveTabShowcase';
import { DocumentExpiryCard } from '../components/DocumentExpiryCard';
import { LanguagePreviewCard } from '../components/LanguagePreviewCard';
import {
  DEMO_TRANSACTIONS,
  EDITORIAL_IMAGES,
  UI_COPY,
} from '../data/carbookData';
import type { CarBookTransaction, Language } from '../utils/carbookFormat';

interface HomePageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenDownload: () => void;
  onNavigateLegal: (path: '/privacy-policy' | '/terms-and-conditions') => void;
}

const TRUST_ICONS = [
  { icon: WifiOff, color: 'text-[#0E9F6E] bg-[#0E9F6E]/10' },
  { icon: Languages, color: 'text-[#B45309] bg-[#F59E0B]/15' },
  { icon: Banknote, color: 'text-[#059669] bg-[#059669]/10' },
  { icon: CloudCog, color: 'text-[#0284C7] bg-[#0284C7]/12' },
];

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  onChangeLang,
  onOpenDownload,
  onNavigateLegal,
}) => {
  const [transactions, setTransactions] = useState<CarBookTransaction[]>(DEMO_TRANSACTIONS);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[lang];

  const handleQuickAdd = (type: 'income' | 'expense') => {
    const newTx: CarBookTransaction =
      type === 'income'
        ? {
            id: `tx-demo-${Date.now()}`,
            type: 'income',
            categoryEn: 'Trip Income',
            categoryBn: 'ট্রিপ আয়',
            noteEn: 'Quick Gulshan drop (demo)',
            noteBn: 'গুলশান ড্রপ (ডেমো)',
            amount: 1500,
            dateIso: '2026-12-23',
            timeLabel: 'Just now',
            periodTags: ['today', 'week', 'month'],
          }
        : {
            id: `tx-demo-${Date.now()}`,
            type: 'expense',
            categoryEn: 'Fuel',
            categoryBn: 'জ্বালানি',
            noteEn: 'CNG refill (demo)',
            noteBn: 'সিএনজি রিফিল (ডেমো)',
            amount: 500,
            dateIso: '2026-12-23',
            timeLabel: 'Just now',
            periodTags: ['today', 'week', 'month'],
          };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden soft-grid-bg">
        {/* Soft warm atmospheric glow — subtle, earthy, never neon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#0E9F6E]/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#F59E0B]/8 blur-3xl"
        />

        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-sm font-semibold text-[#059669]">
                {lang === 'en'
                  ? 'Built for vehicle owners in Bangladesh · BDT (৳)'
                  : 'বাংলাদেশের গাড়ি মালিকদের জন্য তৈরি · টাকা (৳)'}
              </p>

              <h1
                className={`text-[clamp(2.25rem,4.2vw,3.5rem)] font-extrabold text-[#1F2937] leading-[1.09] tracking-tight ${
                  lang === 'bn' ? 'font-bn leading-[1.22]' : ''
                }`}
              >
                {copy.heroHeadline}
              </h1>

              <p
                className={`text-base sm:text-[17px] text-[#525F70] leading-relaxed max-w-xl ${
                  lang === 'bn' ? 'font-bn' : ''
                }`}
              >
                {copy.heroSub}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#0E9F6E] hover:bg-[#059669] text-white text-sm sm:text-base font-bold transition-all duration-150 shadow-sm hover:shadow-md cursor-pointer whitespace-nowrap"
                >
                  <Smartphone className="w-4.5 h-4.5" aria-hidden="true" />
                  <span className={lang === 'bn' ? 'font-bn' : ''}>{copy.heroPrimaryCta}</span>
                </button>
                <button
                  type="button"
                  onClick={scrollToFeatures}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#FFFDF9] hover:bg-[#EFECE6]/70 text-[#1F2937] border border-[#1F2937]/12 text-sm sm:text-base font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className={lang === 'bn' ? 'font-bn' : ''}>{copy.heroSecondaryCta}</span>
                  <ArrowDown className="w-4 h-4 text-[#0E9F6E]" aria-hidden="true" />
                </button>
              </div>

              <p className="pt-2 text-xs text-[#6B7280] leading-relaxed">
                Cars, microbuses, CNG &amp; pickups · One dedicated vehicle per install · Zero ads or tracking
              </p>
            </motion.div>

            {/* Right Interactive Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <PhoneMockup
                lang={lang}
                transactions={transactions}
                onQuickAdd={handleQuickAdd}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. QUICK TRUST STRIP */}
      <section aria-label="Key guarantees" className="border-y border-[#1F2937]/8 bg-[#FFFDF9]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {copy.trustChips.map((chip, idx) => {
              const Icon = TRUST_ICONS[idx].icon;
              return (
                <div
                  key={chip}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#FAF9F6] border border-[#1F2937]/6"
                >
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${TRUST_ICONS[idx].color}`}
                  >
                    <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                  </span>
                  <span className={`text-sm font-semibold text-[#1F2937] ${lang === 'bn' ? 'font-bn' : ''}`}>
                    {chip}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Real-World Bangladesh Context Strip */}
      <section className="pt-14 pb-4">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            <div className="md:col-span-7 relative rounded-3xl overflow-hidden bg-[#E5E7EB] h-[270px] sm:h-[320px] warm-shadow">
              {!imgErrors.dhaka ? (
                <img
                  src={EDITORIAL_IMAGES.dhakaMorningDrive}
                  alt="Silver sedan driving along a sunlit tree-lined avenue in Dhaka, Bangladesh"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((prev) => ({ ...prev, dhaka: true }))}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0E9F6E]/20 to-[#F59E0B]/15 flex items-center justify-center p-6">
                  <Car className="w-12 h-12 text-[#0E9F6E]" aria-hidden="true" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/88 via-[#111827]/28 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <p className="text-lg sm:text-xl font-bold leading-snug">
                  {lang === 'en'
                    ? 'Designed for everyday Dhaka streets and long highway trips'
                    : 'ঢাকার প্রতিদিনের রাস্তা থেকে দূরপাল্লার হাইওয়ে ট্রিপের জন্য'}
                </p>
                <p className="mt-1 text-sm text-white/90">
                  {lang === 'en'
                    ? 'Replace torn paper logbooks with a calm, accurate record kept right in your pocket.'
                    : 'ছেঁড়া কাগজের খাতার বদলে পকেটেই রাখুন পরিষ্কার ও নির্ভুল হিসাব।'}
                </p>
              </div>
            </div>

            <div className="md:col-span-5 relative rounded-3xl overflow-hidden bg-[#E5E7EB] h-[250px] sm:h-[320px] warm-shadow">
              {!imgErrors.highway ? (
                <img
                  src={EDITORIAL_IMAGES.greenHighwayVan}
                  alt="White passenger microbus traveling on a green highway in Bangladesh"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((prev) => ({ ...prev, highway: true }))}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0284C7]/20 to-[#0E9F6E]/15 flex items-center justify-center p-6">
                  <Car className="w-12 h-12 text-[#0284C7]" aria-hidden="true" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/88 via-[#111827]/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <p className="text-lg font-bold leading-snug">
                  {lang === 'en'
                    ? 'One clear ledger per vehicle'
                    : 'একটি গাড়ির জন্য একটি স্পষ্ট খাতা'}
                </p>
                <p className="mt-1 text-sm text-white/90">
                  {lang === 'en'
                    ? 'Track monthly rent, driver salary, oil changes, and BRTA renewals without confusion.'
                    : 'মাসিক ভাড়া, ড্রাইভারের বেতন, সার্ভিসিং ও বিআরটিএ নবায়ন রাখুন ঝামেলামুক্ত।'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 5-TAB NAVIGATION SHOWCASE */}
      <FiveTabShowcase lang={lang} />

      {/* 4. DOCUMENT EXPIRY REMINDERS */}
      <DocumentExpiryCard lang={lang} />

      {/* 5. PRIVACY, SECURITY & ENCRYPTED BACKUP BENTO */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0284C7]">
              {lang === 'en' ? 'Privacy & peace of mind' : 'গোপনীয়তা ও নিরাপত্তা'}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#1F2937] tracking-tight">
              {lang === 'en'
                ? 'Your vehicle income stays between you and your phone'
                : 'আপনার গাড়ির আয়ের হিসাব শুধু আপনারই কাছে'}
            </h2>
            <p className="mt-3 text-base text-[#525F70] leading-relaxed">
              {lang === 'en'
                ? 'No company servers, no ad networks, and no hidden cloud sync. You lock the app on your phone and control your own encrypted backup.'
                : 'কোনো কোম্পানির সার্ভার নেই, কোনো বিজ্ঞাপন নেই। পিন লক ও এনক্রিপ্টেড ব্যাকআপের পূর্ণ নিয়ন্ত্রণ আপনার হাতে।'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Card 1: Security & PIN Lock */}
            <div className="rounded-3xl bg-[#FFFDF9] border border-[#1F2937]/8 p-7 sm:p-9 warm-shadow flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0E9F6E]/12 text-[#0E9F6E] flex items-center justify-center">
                  <Fingerprint className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-[#1F2937] tracking-tight">
                  {lang === 'en' ? 'Security & PIN Lock' : 'সিকিউরিটি ও পিন লক'}
                </h3>
                <p className="text-[15px] text-[#525F70] leading-relaxed">
                  Keep your income, driver payments, and trip history private even when you hand
                  your phone to a friend or family member.
                </p>

                <ul className="space-y-3 pt-2 text-sm text-[#374151]">
                  <li className="flex items-start gap-3">
                    <Lock className="w-4 h-4 text-[#0E9F6E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Choose a <strong>4-digit or 6-digit PIN</strong> — never stored in plain text.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Fingerprint className="w-4 h-4 text-[#0E9F6E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Optional <strong>Biometric / Fingerprint</strong> unlock using device hardware.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Wrong-attempt countdown protection with <strong>zero silent data deletion</strong>.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[#1F2937]/8 flex items-center justify-between gap-4">
                <span className="text-xs text-[#6B7280]">Read how we handle locks &amp; local data</span>
                <button
                  type="button"
                  onClick={() => onNavigateLegal('/privacy-policy')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] hover:text-[#047857] cursor-pointer whitespace-nowrap"
                >
                  <span>Privacy Policy</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Card 2: Encrypted Google Drive Backup */}
            <div className="rounded-3xl bg-[#FFFDF9] border border-[#1F2937]/8 p-7 sm:p-9 warm-shadow flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0284C7]/12 text-[#0284C7] flex items-center justify-center">
                  <CloudCog className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-[#1F2937] tracking-tight">
                  {lang === 'en' ? 'Encrypted Google Drive Backup' : 'এনক্রিপ্টেড গুগল ড্রাইভ ব্যাকআপ'}
                </h3>
                <p className="text-[15px] text-[#525F70] leading-relaxed">
                  Changing phones? Back up safely inside CarBook’s private Drive app folder —
                  CarBook never accesses Gmail or any of your personal Drive files.
                </p>

                <ul className="space-y-3 pt-2 text-sm text-[#374151]">
                  <li className="flex items-start gap-3">
                    <KeyRound className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Protected by your own <strong>Backup Password (8+ characters)</strong> before upload.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Manual Backup or <strong>Auto Daily Backup (~12:00 AM BD time)</strong> with 30-day history.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Eye className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Safe <strong>Restore Preview</strong> lets you verify details before replacing phone data.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[#1F2937]/8 flex items-center justify-between gap-4">
                <span className="text-xs text-[#6B7280]">Backup retention &amp; password rules</span>
                <button
                  type="button"
                  onClick={() => onNavigateLegal('/terms-and-conditions')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer whitespace-nowrap"
                >
                  <span>Read Terms</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LANGUAGE TOGGLE PREVIEW */}
      <LanguagePreviewCard lang={lang} onChangeLang={onChangeLang} />

      {/* 7. CLOSING CTA BANNER */}
      <section className="pt-6 pb-8">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0E9F6E] overflow-hidden warm-shadow grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-5 text-white">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#FEF3C7]">
                <ShieldCheck className="w-4.5 h-4.5" aria-hidden="true" />
                <span>
                  {lang === 'en' ? 'Ready for your next trip' : 'আপনার পরবর্তী ট্রিপের জন্য প্রস্তুত'}
                </span>
              </div>
              <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.14] ${lang === 'bn' ? 'font-bn leading-[1.24]' : ''}`}>
                {lang === 'en'
                  ? 'Know your real monthly profit without guesswork'
                  : 'অনুমান নয়, জানুন আপনার গাড়ির আসল মাসিক লাভ'}
              </h2>
              <p className={`text-base text-white/90 leading-relaxed max-w-xl ${lang === 'bn' ? 'font-bn' : ''}`}>
                {lang === 'en'
                  ? 'Stop losing receipts or missing renewal deadlines. Log every taka offline, export clean PDF summaries for your driver or accountant, and drive with peace of mind.'
                  : 'রসিদ হারানো বা নবায়নের তারিখ ভুলে যাওয়ার ঝামেলা শেষ। অফলাইনেই প্রতিটি হিসাব রাখুন এবং প্রয়োজনে ড্রাইভার বা হিসাবরক্ষকের জন্য পিডিএফ শেয়ার করুন।'}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#FFFDF9] text-[#059669] hover:bg-[#FAF9F6] text-sm sm:text-base font-bold transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <Smartphone className="w-4.5 h-4.5" aria-hidden="true" />
                  <span className={lang === 'bn' ? 'font-bn' : ''}>{copy.heroPrimaryCta}</span>
                </button>
                <span className="text-xs text-white/85">
                  Android 8.0+ · Offline-first · English &amp; বাংলা
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#059669]">
              {!imgErrors.owner ? (
                <img
                  src={EDITORIAL_IMAGES.carOwnerKeys}
                  alt="Smiling Bangladeshi car owner holding keys beside his parked silver sedan"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((prev) => ({ ...prev, owner: true }))}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-[#047857] flex items-center justify-center p-10 text-white/70">
                  <Car className="w-16 h-16" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
