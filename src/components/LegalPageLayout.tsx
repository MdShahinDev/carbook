import React, { useEffect, useState } from 'react';
import {
  Database,
  ShieldCheck,
  Lock,
  Bell,
  Eye,
  FileText,
  CheckCircle2,
  RefreshCw,
  AlertTriangle,
  Scale,
  Mail,
  ArrowLeft,
  Calendar,
} from 'lucide-react';
import type { LegalSection } from '../data/carbookData';

interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
  onBackHome: () => void;
  otherPageLabel: string;
  onNavigateOther: () => void;
  showPlainSummaryBadge?: boolean;
}

const ICON_MAP: Record<LegalSection['iconName'], React.FC<{ className?: string }>> = {
  database: Database,
  shield: ShieldCheck,
  lock: Lock,
  bell: Bell,
  eye: Eye,
  file: FileText,
  check: CheckCircle2,
  refresh: RefreshCw,
  alert: AlertTriangle,
  scale: Scale,
  mail: Mail,
};

const COLOR_MAP: Record<LegalSection['color'], string> = {
  emerald: 'bg-[#0E9F6E]/12 text-[#059669]',
  sky: 'bg-[#0284C7]/12 text-[#0284C7]',
  amber: 'bg-[#F59E0B]/15 text-[#B45309]',
  coral: 'bg-[#E11D48]/10 text-[#BE123C]',
};

export const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({
  title,
  subtitle,
  lastUpdated,
  sections,
  onBackHome,
  otherPageLabel,
  onNavigateOther,
  showPlainSummaryBadge = false,
}) => {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="py-10 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Title */}
        <div className="max-w-3xl pb-10 border-b border-[#1F2937]/10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525F70] hover:text-[#059669] transition-colors cursor-pointer mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1F2937] tracking-tight">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#525F70] leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium text-[#525F70]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0E9F6E]/10 text-[#047857] font-semibold">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              Last Updated: {lastUpdated}
            </span>
            <span aria-hidden="true">·</span>
            <span>Applies to CarBook Android App</span>
          </div>
        </div>

        {/* Two-Column Editorial Layout with Sticky TOC */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Table of Contents Sidebar */}
          <aside
            aria-label="Table of contents"
            className="lg:col-span-4 lg:sticky lg:top-[92px] rounded-2xl bg-[#FFFDF9] border border-[#1F2937]/8 p-5"
          >
            <p className="text-xs font-bold text-[#1F2937] mb-3 tracking-wide">
              On this page
            </p>
            <nav className="space-y-1">
              {sections.map((section) => {
                const isCurrent = activeId === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#0E9F6E]/10 text-[#059669] font-semibold'
                        : 'text-[#525F70] hover:bg-[#FAF9F6] hover:text-[#1F2937]'
                    }`}
                  >
                    <span className="tabular-nums text-xs opacity-70 mt-0.5 shrink-0">
                      {section.number}
                    </span>
                    <span className="leading-snug">{section.title}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-5 pt-4 border-t border-[#1F2937]/8 flex flex-col gap-2">
              <button
                type="button"
                onClick={onNavigateOther}
                className="text-left text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
              >
                Also read: {otherPageLabel} →
              </button>
            </div>
          </aside>

          {/* Main Readable Sections */}
          <div className="lg:col-span-8 space-y-6">
            {sections.map((section) => {
              const Icon = ICON_MAP[section.iconName];
              return (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 rounded-3xl bg-[#FFFDF9] border border-[#1F2937]/8 p-6 sm:p-8 warm-shadow space-y-4"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${COLOR_MAP[section.color]}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#6B7280] tabular-nums">
                        Section {section.number}
                      </p>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#1F2937] tracking-tight mt-0.5">
                        {section.title}
                      </h2>
                    </div>
                  </div>

                  {/* Plain-English Summary Callout (no thick left border cliché!) */}
                  <div className="rounded-2xl bg-[#FAF9F6] border border-[#1F2937]/8 px-4 py-3 text-sm text-[#374151]">
                    <span className="font-semibold text-[#059669]">
                      {showPlainSummaryBadge ? 'Plain-English summary: ' : 'Quick summary: '}
                    </span>
                    {section.summary}
                  </div>

                  <div className="space-y-3 text-[15px] text-[#374151] leading-relaxed">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {section.bullets && (
                    <ul className="space-y-2.5 pt-1 text-[15px] text-[#374151]">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2
                            className="w-4 h-4 text-[#0E9F6E] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
};
