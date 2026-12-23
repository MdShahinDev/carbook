import React from 'react';
import { LegalPageLayout } from '../components/LegalPageLayout';
import { TERMS_SECTIONS } from '../data/carbookData';

interface TermsPageProps {
  onBackHome: () => void;
  onNavigatePrivacy: () => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({
  onBackHome,
  onNavigatePrivacy,
}) => {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="Simple, honest terms written for real vehicle owners — explaining single-vehicle record keeping, PIN & backup password responsibility, daily backup scheduling, and document reminders."
      lastUpdated="December 2026"
      sections={TERMS_SECTIONS}
      onBackHome={onBackHome}
      otherPageLabel="Privacy Policy"
      onNavigateOther={onNavigatePrivacy}
      showPlainSummaryBadge
    />
  );
};
