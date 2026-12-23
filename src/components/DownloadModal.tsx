import React, { useEffect, useRef } from 'react';
import { X, Smartphone, ShieldCheck, CheckCircle2, Cloud, Languages } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ open, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1F2937]/45 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#1F2937]/10"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close download dialog"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl inline-flex items-center justify-center text-[#525F70] hover:bg-[#1F2937]/6 hover:text-[#1F2937] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-[#0E9F6E]/12 text-[#0E9F6E] flex items-center justify-center mb-5">
              <Smartphone className="w-6 h-6" aria-hidden="true" />
            </div>

            <h2
              id="download-modal-title"
              className="text-2xl font-bold text-[#1F2937] tracking-tight"
            >
              Get CarBook for Android
            </h2>
            <p className="mt-2 text-sm text-[#525F70] leading-relaxed">
              CarBook runs completely offline on Android 8.0 and newer. Set up your single
              vehicle in under a minute — no account sign-up required to start tracking.
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-[#374151]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0E9F6E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Works offline right after install with BDT (৳) default</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Languages className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Instant English &amp; বাংলা switch across menus and PDF exports</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Cloud className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Optional encrypted backup in your private Google Drive folder</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                <span>4/6-digit PIN &amp; fingerprint protection with zero cloud tracking</span>
              </li>
            </ul>

            <div className="mt-7 p-4 rounded-2xl bg-[#FAF9F6] border border-[#1F2937]/8 space-y-2">
              <p className="text-xs font-semibold text-[#1F2937]">Early Release Availability</p>
              <p className="text-xs text-[#525F70] leading-relaxed">
                Android APK &amp; Google Play listing details are shared directly with vehicle
                owners. Request the latest verified installer at{' '}
                <a
                  href="mailto:hello.shahinofficial@gmail.com?subject=CarBook%20Android%20Download"
                  className="font-semibold text-[#059669] hover:underline"
                >
                  hello.shahinofficial@gmail.com
                </a>
                .
              </p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0E9F6E] hover:bg-[#059669] rounded-xl transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
