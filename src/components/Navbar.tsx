import React, { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { CarBookLogo } from './CarBookLogo';
import type { Language } from '../utils/carbookFormat';
import { UI_COPY } from '../data/carbookData';

export type AppRoute = '/' | '/privacy-policy' | '/terms-and-conditions';

interface NavbarProps {
  currentPath: AppRoute;
  onNavigate: (path: AppRoute, hash?: string) => void;
  lang: Language;
  onToggleLang: () => void;
  onOpenDownload: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  lang,
  onToggleLang,
  onOpenDownload,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[lang];

  const handleLinkClick = (path: AppRoute, hash?: string) => {
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  const navLinkClass = (active: boolean) =>
    `relative text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 ${
      active
        ? 'text-[#059669]'
        : 'text-[#374151] hover:text-[#059669]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#1F2937]/8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F6E] rounded-lg"
          aria-label="CarBook Home"
        >
          <CarBookLogo />
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className={navLinkClass(currentPath === '/')}
          >
            {copy.navHome}
            {currentPath === '/' && (
              <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#0E9F6E] rounded-full" />
            )}
          </a>
          <a
            href="/#features"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/', 'features');
            }}
            className={navLinkClass(false)}
          >
            {copy.navFeatures}
          </a>
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/privacy-policy');
            }}
            className={navLinkClass(currentPath === '/privacy-policy')}
          >
            {copy.navPrivacy}
            {currentPath === '/privacy-policy' && (
              <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#0E9F6E] rounded-full" />
            )}
          </a>
          <a
            href="/terms-and-conditions"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/terms-and-conditions');
            }}
            className={navLinkClass(currentPath === '/terms-and-conditions')}
          >
            {copy.navTerms}
            {currentPath === '/terms-and-conditions' && (
              <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#0E9F6E] rounded-full" />
            )}
          </a>
        </nav>

        {/* Zone 3: Language visual toggle + primary Download App CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Bengali' : 'Switch language to English'}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#374151] hover:text-[#059669] border border-[#1F2937]/12 bg-[#FFFDF9] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className={lang === 'en' ? 'text-[#059669]' : 'text-[#6B7280]'}>EN</span>
            <span className="text-[#D1D5DB]" aria-hidden="true">/</span>
            <span className={`font-bn ${lang === 'bn' ? 'text-[#059669]' : 'text-[#6B7280]'}`}>
              বাংলা
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenDownload}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0E9F6E] hover:bg-[#059669] rounded-xl transition-all duration-150 shadow-sm hover:shadow-md cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{copy.downloadApp}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#1F2937] hover:bg-[#1F2937]/5 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1F2937]/8 bg-[#FFFDF9] px-5 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className={`block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
              currentPath === '/' ? 'bg-[#0E9F6E]/10 text-[#059669]' : 'text-[#1F2937] hover:bg-[#1F2937]/5'
            }`}
          >
            {copy.navHome}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/', 'features')}
            className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#1F2937] hover:bg-[#1F2937]/5"
          >
            {copy.navFeatures}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/privacy-policy')}
            className={`block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
              currentPath === '/privacy-policy' ? 'bg-[#0E9F6E]/10 text-[#059669]' : 'text-[#1F2937] hover:bg-[#1F2937]/5'
            }`}
          >
            {copy.navPrivacy}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('/terms-and-conditions')}
            className={`block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium ${
              currentPath === '/terms-and-conditions' ? 'bg-[#0E9F6E]/10 text-[#059669]' : 'text-[#1F2937] hover:bg-[#1F2937]/5'
            }`}
          >
            {copy.navTerms}
          </button>
          <div className="pt-2 border-t border-[#1F2937]/8 flex items-center justify-between px-3">
            <span className="text-xs font-medium text-[#525F70]">Language / ভাষা</span>
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[#1F2937]/12 rounded-lg bg-[#FAF9F6]"
            >
              <span className={lang === 'en' ? 'text-[#059669]' : 'text-[#6B7280]'}>EN</span>
              <span className="text-[#D1D5DB]">/</span>
              <span className={`font-bn ${lang === 'bn' ? 'text-[#059669]' : 'text-[#6B7280]'}`}>
                বাংলা
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
