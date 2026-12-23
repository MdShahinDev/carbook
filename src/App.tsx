import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar, type AppRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { DownloadModal } from './components/DownloadModal';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import type { Language } from './utils/carbookFormat';

function resolveRoute(pathname: string): AppRoute {
  if (pathname === '/privacy-policy') return '/privacy-policy';
  if (pathname === '/terms-and-conditions') return '/terms-and-conditions';
  return '/';
}

const PAGE_TITLES: Record<AppRoute, string> = {
  '/': 'CarBook — Private Vehicle Income & Expense Tracker for Bangladesh',
  '/privacy-policy': 'Privacy Policy — CarBook',
  '/terms-and-conditions': 'Terms & Conditions — CarBook',
};

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    resolveRoute(window.location.pathname)
  );
  const [lang, setLang] = useState<Language>('en');
  const [downloadOpen, setDownloadOpen] = useState(false);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path: AppRoute, hash?: string) => {
    const targetUrl = hash ? `${path}#${hash}` : path;
    if (window.location.pathname !== path || hash) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(path);

    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1F2937]">
        <Navbar
          currentPath={route}
          onNavigate={navigate}
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
          onOpenDownload={() => setDownloadOpen(true)}
        />

        <div className="flex-1">
          {route === '/' && (
            <HomePage
              lang={lang}
              onChangeLang={setLang}
              onOpenDownload={() => setDownloadOpen(true)}
              onNavigateLegal={(legalPath) => navigate(legalPath)}
            />
          )}
          {route === '/privacy-policy' && (
            <PrivacyPolicyPage
              onBackHome={() => navigate('/')}
              onNavigateTerms={() => navigate('/terms-and-conditions')}
            />
          )}
          {route === '/terms-and-conditions' && (
            <TermsPage
              onBackHome={() => navigate('/')}
              onNavigatePrivacy={() => navigate('/privacy-policy')}
            />
          )}
        </div>

        <Footer
          onNavigate={navigate}
          onOpenDownload={() => setDownloadOpen(true)}
        />

        <DownloadModal open={downloadOpen} onClose={() => setDownloadOpen(false)} />
      </div>
    </MotionConfig>
  );
}
