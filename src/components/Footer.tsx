import React from 'react';
import { Mail, ShieldCheck } from 'lucide-react';
import { CarBookLogo } from './CarBookLogo';
import type { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (path: AppRoute, hash?: string) => void;
  onOpenDownload: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDownload }) => {
  return (
    <footer className="border-t border-[#1F2937]/8 bg-[#FFFDF9] mt-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
            >
              <CarBookLogo />
            </a>
            <p className="text-sm text-[#525F70] leading-relaxed max-w-sm">
              A private, offline-first ledger crafted for car, microbus, CNG, and pickup owners
              across Bangladesh. Track every taka in English &amp; বাংলা with complete ownership
              of your data.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#525F70] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                100% Offline-First
              </span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-[#1F2937] tracking-wide">Product</h3>
            <ul className="space-y-2.5 text-sm text-[#525F70]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="hover:text-[#059669] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#features"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'features');
                  }}
                  className="hover:text-[#059669] transition-colors"
                >
                  5-Tab Tour
                </a>
              </li>
              <li>
                <a
                  href="/#reminders"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'reminders');
                  }}
                  className="hover:text-[#059669] transition-colors"
                >
                  Document Alerts
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="hover:text-[#059669] transition-colors cursor-pointer"
                >
                  Download App
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-[#1F2937] tracking-wide">Legal</h3>
            <ul className="space-y-2.5 text-sm text-[#525F70]">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy-policy');
                  }}
                  className="hover:text-[#059669] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/terms-and-conditions');
                  }}
                  className="hover:text-[#059669] transition-colors"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-[#1F2937] tracking-wide">Support</h3>
            <p className="text-sm text-[#525F70] leading-relaxed">
              Questions about Google Drive backups, PDF exports, or PIN recovery?
            </p>
            <a
              href="mailto:hello.shahinofficial@gmail.com"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#059669] hover:text-[#047857] transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>hello.shahinofficial@gmail.com</span>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1F2937]/8 flex items-center justify-between gap-3 text-xs text-[#6B7280]">
          <p>
            © {new Date().getFullYear()} CarBook. All rights reserved. | Developed and Design By Md Shahin
          </p>
        </div>
      </div>
    </footer>
  );
};
