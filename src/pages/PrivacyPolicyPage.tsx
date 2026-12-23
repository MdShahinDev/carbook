import React from 'react';
import { LegalPageLayout } from '../components/LegalPageLayout';
import { PRIVACY_SECTIONS } from '../data/carbookData';

interface PrivacyPolicyPageProps {
  onBackHome: () => void;
  onNavigateTerms: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onBackHome,
  onNavigateTerms,
}) => {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="CarBook is built offline-first so your vehicle’s daily income, expenses, and document dates remain private on your own phone. Here is exactly what stays local and how optional Google Drive backups work."
      lastUpdated="December 2026"
      sections={PRIVACY_SECTIONS}
      onBackHome={onBackHome}
      otherPageLabel="Terms & Conditions"
      onNavigateOther={onNavigateTerms}
    />
  );
};
