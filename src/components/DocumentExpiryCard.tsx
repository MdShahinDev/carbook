import React from 'react';
import {
  BellRing,
  CheckCircle2,
  Clock,
  AlertTriangle,
  CircleDashed,
  ShieldCheck,
} from 'lucide-react';
import { DOCUMENT_EXPIRIES } from '../data/carbookData';
import { getExpiryStatus, type Language } from '../utils/carbookFormat';

interface DocumentExpiryCardProps {
  lang: Language;
}

const MILESTONES = [
  { day: '30 Days before', bnDay: '৩০ দিন আগে', descEn: 'Plan your inspection & budget early', descBn: 'আগেই প্রস্তুতি ও বাজেট ঠিক করুন', color: 'bg-[#0284C7]' },
  { day: '7 Days before', bnDay: '৭ দিন আগে', descEn: 'Gather papers and book a BRTA slot', descBn: 'কাগজপত্র গুছিয়ে বিআরটিএ স্লট নিন', color: 'bg-[#F59E0B]' },
  { day: '1 Day before', bnDay: '১ দিন আগে', descEn: 'Final offline reminder before deadline', descBn: 'মেয়াদ শেষের আগের দিনের রিমাইন্ডার', color: 'bg-[#EA580C]' },
  { day: 'On the expiry date', bnDay: 'মেয়াদের দিনেই', descEn: 'Clear alert right on your phone screen', descBn: 'শেষ দিনে ফোনেই স্পষ্ট সতর্কতা', color: 'bg-[#E11D48]' },
];

export const DocumentExpiryCard: React.FC<DocumentExpiryCardProps> = ({ lang }) => {
  return (
    <section id="reminders" className="scroll-mt-24 py-16 sm:py-20 bg-[#FFFDF9] border-y border-[#1F2937]/6">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Explanation + Notification Milestones Timeline */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#B45309]">
                {lang === 'en' ? 'Document expiry reminders' : 'কাগজপত্রের মেয়াদ রিমাইন্ডার'}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#1F2937] tracking-tight">
                {lang === 'en'
                  ? 'Never pay a late renewal fine again'
                  : 'মেয়াদ শেষের জরিমানা আর নয়'}
              </h2>
              <p className="mt-3 text-base text-[#525F70] leading-relaxed">
                {lang === 'en'
                  ? 'Save the expiry dates for all four essential vehicle papers once. CarBook schedules four gentle offline notifications straight on your phone.'
                  : 'গাড়ির চারটি জরুরি কাগজের মেয়াদ একবার লিখে রাখুন। ইন্টারনেট ছাড়াই কারবুক আপনাকে চার ধাপে মনে করিয়ে দেবে।'}
              </p>
            </div>

            {/* 4-Milestone Offline Alert Timeline */}
            <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#1F2937]/10">
              {MILESTONES.map((step) => (
                <div key={step.day} className="relative">
                  <span
                    className={`absolute -left-6 top-1 w-4 h-4 rounded-full ${step.color} ring-4 ring-[#FFFDF9]`}
                    aria-hidden="true"
                  />
                  <p className={`text-sm font-bold text-[#1F2937] ${lang === 'bn' ? 'font-bn' : ''}`}>
                    {lang === 'en' ? step.day : step.bnDay}
                  </p>
                  <p className={`text-sm text-[#525F70] ${lang === 'bn' ? 'font-bn' : ''}`}>
                    {lang === 'en' ? step.descEn : step.descBn}
                  </p>
                </div>
              ))}
            </div>

            <p className="inline-flex items-center gap-2 text-xs font-medium text-[#525F70] pt-1">
              <BellRing className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              <span>Works 100% offline using local Android alarms</span>
            </p>
          </div>

          {/* Right Document Status Board */}
          <div className="lg:col-span-7 rounded-3xl bg-[#FAF9F6] border border-[#1F2937]/8 p-5 sm:p-8 warm-shadow">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#1F2937]/8">
              <div>
                <h3 className="text-lg font-bold text-[#1F2937]">
                  {lang === 'en' ? 'Essential Vehicle Documents' : 'প্রয়োজনীয় গাড়ির কাগজপত্র'}
                </h3>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Toyota Corolla Axio · Dhaka Metro-Ga 34-8912
                </p>
              </div>
              <ShieldCheck className="w-6 h-6 text-[#0E9F6E] shrink-0" aria-hidden="true" />
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DOCUMENT_EXPIRIES.map((doc) => {
                const evaluation = getExpiryStatus(doc.daysRemaining);
                let pillClass = 'bg-[#F3F4F6] text-[#4B5563] border-[#D1D5DB]';
                let StatusIcon = CircleDashed;

                if (evaluation.status === 'valid') {
                  pillClass = 'bg-[#0E9F6E]/10 text-[#047857] border-[#0E9F6E]/25';
                  StatusIcon = CheckCircle2;
                } else if (evaluation.status === 'expiring_soon') {
                  pillClass = 'bg-[#F59E0B]/15 text-[#B45309] border-[#F59E0B]/30';
                  StatusIcon = Clock;
                } else if (evaluation.status === 'expired') {
                  pillClass = 'bg-[#E11D48]/10 text-[#BE123C] border-[#E11D48]/25';
                  StatusIcon = AlertTriangle;
                }

                return (
                  <div
                    key={doc.id}
                    className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF9] border border-[#1F2937]/8 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${pillClass} ${
                          lang === 'bn' ? 'font-bn' : ''
                        }`}
                      >
                        <StatusIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'en' ? evaluation.labelEn : evaluation.labelBn}</span>
                      </span>
                      <h4 className={`pt-2 text-base font-bold text-[#1F2937] ${lang === 'bn' ? 'font-bn' : ''}`}>
                        {lang === 'en' ? doc.nameEn : doc.nameBn}
                      </h4>
                      <p className={`text-xs text-[#6B7280] ${lang === 'bn' ? 'font-bn' : ''}`}>
                        {lang === 'en' ? doc.authorityEn : doc.authorityBn}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#1F2937]/6 flex items-center justify-between text-xs">
                      <span className="text-[#6B7280]">
                        {lang === 'en' ? 'Expiry date' : 'মেয়াদ'}
                      </span>
                      <span className={`font-semibold text-[#1F2937] tabular-nums ${lang === 'bn' ? 'font-bn' : ''}`}>
                        {lang === 'en' ? doc.expiryDateEn : doc.expiryDateBn}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
