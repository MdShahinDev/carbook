import type { CarBookTransaction, Language } from '../utils/carbookFormat';

export const EDITORIAL_IMAGES = {
  dhakaMorningDrive: '/src/assets/images/dhaka_morning_drive_1798044567567.jpg',
  carOwnerKeys: '/src/assets/images/bd_car_owner_keys_1798044567496.jpg',
  greenHighwayVan: '/src/assets/images/bd_green_highway_van_1798044567760.jpg',
} as const;

export const INITIAL_VEHICLE = {
  name: 'Toyota Corolla Axio',
  plateEn: 'Dhaka Metro-Ga 34-8912',
  plateBn: 'ঢাকা মেট্রো-গ ৩৪-৮৯১২',
  modelYear: '2019',
  driverNameEn: 'Rafiqul Islam',
  driverNameBn: 'রফিকুল ইসলাম',
};

export const DEMO_TRANSACTIONS: CarBookTransaction[] = [
  {
    id: 'tx-1',
    type: 'income',
    categoryEn: 'Daily Rent',
    categoryBn: 'দৈনিক ভাড়া',
    noteEn: 'Banani to Airport round trip',
    noteBn: 'বনানী থেকে এয়ারপোর্ট রাউন্ড ট্রিপ',
    amount: 3500,
    dateIso: '2026-12-23',
    timeLabel: '09:15 AM',
    periodTags: ['today', 'week', 'month'],
  },
  {
    id: 'tx-2',
    type: 'expense',
    categoryEn: 'Fuel',
    categoryBn: 'জ্বালানি',
    noteEn: 'Octane refill (Mohakhali)',
    noteBn: 'অকটেন রিফিল (মহাখালী)',
    amount: 1200,
    dateIso: '2026-12-23',
    timeLabel: '11:40 AM',
    periodTags: ['today', 'week', 'month'],
  },
  {
    id: 'tx-3',
    type: 'income',
    categoryEn: 'Trip Income',
    categoryBn: 'ট্রিপ আয়',
    noteEn: 'Uttara office drop',
    noteBn: 'উত্তরা অফিস ড্রপ',
    amount: 1450,
    dateIso: '2026-12-23',
    timeLabel: '04:20 PM',
    periodTags: ['today', 'week', 'month'],
  },
  {
    id: 'tx-4',
    type: 'expense',
    categoryEn: 'Toll',
    categoryBn: 'টোল',
    noteEn: 'Dhaka Elevated Expressway',
    noteBn: 'ঢাকা এলিভেটেড এক্সপ্রেসওয়ে',
    amount: 160,
    dateIso: '2026-12-22',
    timeLabel: '08:05 AM',
    periodTags: ['week', 'month'],
  },
  {
    id: 'tx-5',
    type: 'income',
    categoryEn: 'Daily Rent',
    categoryBn: 'দৈনিক ভাড়া',
    noteEn: 'Full-day family charter (Gazipur)',
    noteBn: 'সারাদিন পারিবারিক ভাড়া (গাজীপুর)',
    amount: 5500,
    dateIso: '2026-12-21',
    timeLabel: '07:30 PM',
    periodTags: ['week', 'month'],
  },
  {
    id: 'tx-6',
    type: 'expense',
    categoryEn: 'Servicing',
    categoryBn: 'সার্ভিসিং',
    noteEn: 'Engine oil & air filter change',
    noteBn: 'ইঞ্জিন অয়েল ও এয়ার ফিল্টার পরিবর্তন',
    amount: 3400,
    dateIso: '2026-12-19',
    timeLabel: '02:10 PM',
    periodTags: ['week', 'month'],
  },
  {
    id: 'tx-7',
    type: 'income',
    categoryEn: 'Monthly Rent',
    categoryBn: 'মাসিক ভাড়া',
    noteEn: 'Corporate office pick & drop',
    noteBn: 'কর্পোরেট অফিস পিক ও ড্রপ',
    amount: 38000,
    dateIso: '2026-12-05',
    timeLabel: '10:00 AM',
    periodTags: ['month'],
  },
  {
    id: 'tx-8',
    type: 'expense',
    categoryEn: 'Driver Salary',
    categoryBn: 'ড্রাইভারের বেতন',
    noteEn: 'Monthly salary — December',
    noteBn: 'মাসিক বেতন — ডিসেম্বর',
    amount: 14000,
    dateIso: '2026-12-02',
    timeLabel: '06:00 PM',
    periodTags: ['month'],
  },
  {
    id: 'tx-9',
    type: 'expense',
    categoryEn: 'Parking',
    categoryBn: 'পার্কিং',
    noteEn: 'Monthly garage rent',
    noteBn: 'মাসিক গ্যারেজ ভাড়া',
    amount: 2500,
    dateIso: '2026-12-01',
    timeLabel: '09:00 AM',
    periodTags: ['month'],
  },
];

export const WEEKLY_BARS = [
  { dayEn: 'Mon', dayBn: 'সোম', income: 3200, expense: 900 },
  { dayEn: 'Tue', dayBn: 'মঙ্গল', income: 4800, expense: 1400 },
  { dayEn: 'Wed', dayBn: 'বুধ', income: 2900, expense: 850 },
  { dayEn: 'Thu', dayBn: 'বৃহঃ', income: 5500, expense: 1650 },
  { dayEn: 'Fri', dayBn: 'শুক্র', income: 6100, expense: 1200 },
  { dayEn: 'Sat', dayBn: 'শনি', income: 4200, expense: 3400 },
  { dayEn: 'Sun', dayBn: 'রবি', income: 4950, expense: 1360 },
];

export interface DocumentExpiryItem {
  id: string;
  nameEn: string;
  nameBn: string;
  authorityEn: string;
  authorityBn: string;
  expiryDateEn: string;
  expiryDateBn: string;
  daysRemaining: number | null;
}

export const DOCUMENT_EXPIRIES: DocumentExpiryItem[] = [
  {
    id: 'doc-reg',
    nameEn: 'Registration Certificate',
    nameBn: 'রেজিস্ট্রেশন সার্টিফিকেট (ব্লু-বুক)',
    authorityEn: 'BRTA Smart Card',
    authorityBn: 'বিআরটিএ স্মার্ট কার্ড',
    expiryDateEn: '14 Oct 2029',
    expiryDateBn: '১৪ অক্টোবর ২০২৯',
    daysRemaining: 1025,
  },
  {
    id: 'doc-fitness',
    nameEn: 'Fitness Certificate',
    nameBn: 'ফিটনেস সার্টিফিকেট',
    authorityEn: 'Annual BRTA Inspection',
    authorityBn: 'বার্ষিক বিআরটিএ পরিদর্শন',
    expiryDateEn: '14 Jan 2027',
    expiryDateBn: '১৪ জানুয়ারি ২০২৭',
    daysRemaining: 22,
  },
  {
    id: 'doc-tax',
    nameEn: 'Tax Token',
    nameBn: 'ট্যাক্স টোকেন',
    authorityEn: 'Road Tax Renewal',
    authorityBn: 'সড়ক কর নবায়ন',
    expiryDateEn: '19 Dec 2026',
    expiryDateBn: '১৯ ডিসেম্বর ২০২৬',
    daysRemaining: -4,
  },
  {
    id: 'doc-insurance',
    nameEn: 'Insurance Policy',
    nameBn: 'বীমা পলিসি',
    authorityEn: 'Optional Third-Party / Comprehensive',
    authorityBn: 'থার্ড-পার্টি / পূর্ণাঙ্গ বীমা',
    expiryDateEn: 'Add expiry date',
    expiryDateBn: 'মেয়াদের তারিখ যোগ করুন',
    daysRemaining: null,
  },
];

export const CATEGORY_BREAKDOWN = [
  { nameEn: 'Driver Salary', nameBn: 'ড্রাইভারের বেতন', amount: 14000, pct: 58, color: '#0284C7' },
  { nameEn: 'Fuel & Octane', nameBn: 'জ্বালানি ও অকটেন', amount: 4800, pct: 20, color: '#F59E0B' },
  { nameEn: 'Servicing', nameBn: 'সার্ভিসিং', amount: 3400, pct: 14, color: '#E11D48' },
  { nameEn: 'Parking & Toll', nameBn: 'পার্কিং ও টোল', amount: 1860, pct: 8, color: '#0E9F6E' },
];

export interface ShowcaseTab {
  id: 'home' | 'reports' | 'add' | 'history' | 'settings';
  labelEn: string;
  labelBn: string;
  headlineEn: string;
  headlineBn: string;
  descEn: string;
  descBn: string;
  bulletsEn: string[];
  bulletsBn: string[];
}

export const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: 'home',
    labelEn: 'Home',
    labelBn: 'হোম',
    headlineEn: 'Your daily profit at a glance',
    headlineBn: 'এক নজরে প্রতিদিনের লাভ-ক্ষতির হিসাব',
    descEn:
      'Open CarBook and immediately see how much your vehicle earned, spent, and netted across Today, Monday–Sunday Weekly, and Monthly summaries.',
    descBn:
      'কারবুক খোলার সাথে সাথেই আজকের, সাপ্তাহিক (সোম–রবি) এবং মাসিক আয়, ব্যয় ও নিট লাভ পরিষ্কারভাবে দেখুন।',
    bulletsEn: [
      'Live Net Balance in BDT (৳) updated the instant you log an entry',
      'Clean Income vs. Expense bar comparison for quick checks',
      'One-tap Add Income & Add Expense buttons right under your thumb',
    ],
    bulletsBn: [
      'নতুন হিসাব যোগ করার সাথে সাথেই নিট ব্যালেন্স আপডেট হয়',
      'আয় ও ব্যয়ের সহজ তুলনামূলক চার্ট',
      'এক ট্যাপেই নতুন আয় বা খরচ যোগ করার সুবিধা',
    ],
  },
  {
    id: 'reports',
    labelEn: 'Reports',
    labelBn: 'রিপোর্ট',
    headlineEn: 'Clear insights & shareable PDF summaries',
    headlineBn: 'স্পষ্ট রিপোর্ট ও সহজে শেয়ারযোগ্য পিডিএফ',
    descEn:
      'Compare Daily, Weekly, Monthly, or Yearly performance. See your average daily income, highest earning day, and export crisp multi-page PDFs in English or বাংলা.',
    descBn:
      'দৈনিক, সাপ্তাহিক, মাসিক বা বার্ষিক হিসাব তুলনা করুন। গড় আয়, সর্বোচ্চ আয়ের দিন দেখুন এবং ইংরেজি বা বাংলায় পিডিএফ তৈরি করুন।',
    bulletsEn: [
      'Average daily income & expense plus highest income/expense day',
      'Category breakdown showing where your fuel and repair money goes',
      'Multi-page PDF export ready for WhatsApp, email, or printing',
    ],
    bulletsBn: [
      'গড় দৈনিক আয়-ব্যয় এবং সর্বোচ্চ আয় ও খরচের দিন',
      'জ্বালানি, বেতন ও মেরামতের খাতভিত্তিক বিস্তারিত বিশ্লেষণ',
      'হোয়াটসঅ্যাপ, ইমেইল বা প্রিন্টের জন্য পরিষ্কার পিডিএফ',
    ],
  },
  {
    id: 'add',
    labelEn: 'Add',
    labelBn: 'যোগ করুন',
    headlineEn: 'Log any trip or fuel bill in seconds',
    headlineBn: 'কয়েক সেকেন্ডেই ট্রিপ বা তেলের খরচ লিখুন',
    descEn:
      'Built for busy roads. Pick a preset Bangladeshi vehicle category or create your own, with exact 2-decimal precision stamped in Asia/Dhaka time.',
    descBn:
      'ব্যস্ত রাস্তাতেও দ্রুত হিসাব রাখুন। প্রস্তুতকৃত ক্যাটাগরি বেছে নিন অথবা নিজের মতো নতুন ক্যাটাগরি তৈরি করুন।',
    bulletsEn: [
      'Income presets: Daily Rent, Monthly Rent, Trip Income, and custom',
      'Expense presets: Fuel, Driver Salary, Servicing, Parking, Toll, Tax & more',
      'Exact 2-decimal taka accuracy timestamped in Bangladesh time',
    ],
    bulletsBn: [
      'আয়ের খাত: দৈনিক ভাড়া, মাসিক ভাড়া, ট্রিপ আয় ও কাস্টম',
      'খরচের খাত: জ্বালানি, ড্রাইভার বেতন, সার্ভিসিং, পার্কিং, টোল ও ট্যাক্স',
      'বাংলাদেশ সময় অনুযায়ী নির্ভুল দুই দশমিক হিসাব',
    ],
  },
  {
    id: 'history',
    labelEn: 'History',
    labelBn: 'ইতিহাস',
    headlineEn: 'Find, edit, or verify any past entry',
    headlineBn: 'যেকোনো পুরোনো হিসাব খুঁজুন বা সংশোধন করুন',
    descEn:
      'No more flipping through torn paper notebooks. Search entries in English or বাংলা, filter by date or type, and fix mistakes with instant recalculation.',
    descBn:
      'পুরোনো খাতা উল্টানোর ঝামেলা শেষ। ইংরেজি বা বাংলায় লিখে খুঁজুন, তারিখ ও ধরন অনুযায়ী ফিল্টার করুন এবং সহজেই সংশোধন করুন।',
    bulletsEn: [
      'Smart search works seamlessly in both English and বাংলা',
      'Filter by All, Income, or Expense with date and amount sorting',
      'Edit or delete any entry and every dashboard total updates immediately',
    ],
    bulletsBn: [
      'ইংরেজি এবং বাংলা—উভয় ভাষায় স্মার্ট সার্চ সুবিধা',
      'তারিখ ও ধরন অনুযায়ী দ্রুত ফিল্টার ও সর্টিং',
      'হিসাব বদলালে বা মুছলে ড্যাশবোর্ড সাথে সাথে আপডেট হয়',
    ],
  },
  {
    id: 'settings',
    labelEn: 'Settings',
    labelBn: 'সেটিংস',
    headlineEn: 'Your vehicle, your lock, your backup rules',
    headlineBn: 'আপনার গাড়ি, আপনার লক, আপনার ব্যাকআপ',
    descEn:
      'Personalize CarBook around your vehicle. Manage document expiry dates, custom categories, language, PIN/fingerprint lock, and private Google Drive backups.',
    descBn:
      'আপনার গাড়ির তথ্য, কাগজপত্রের মেয়াদ, ভাষা, পিন/ফিঙ্গারপ্রিন্ট লক এবং গুগল ড্রাইভ ব্যাকআপ এক জায়গা থেকে নিয়ন্ত্রণ করুন।',
    bulletsEn: [
      'Single-vehicle profile with registration number & driver details',
      '4-digit or 6-digit PIN lock with optional fingerprint unlock',
      'Encrypted Drive backup schedule (~12:00 AM Bangladesh time)',
    ],
    bulletsBn: [
      'একটি গাড়ির সম্পূর্ণ তথ্য ও রেজিস্ট্রেশন নম্বর সংরক্ষণ',
      '৪ বা ৬ সংখ্যার পিন ও ফিঙ্গারপ্রিন্ট আনলক সুবিধা',
      'প্রতিদিন রাত ১২টার দিকে স্বয়ংক্রিয় এনক্রিপ্টেড ড্রাইভ ব্যাকআপ',
    ],
  },
];

export const UI_COPY: Record<
  Language,
  {
    navHome: string;
    navFeatures: string;
    navPrivacy: string;
    navTerms: string;
    downloadApp: string;
    heroHeadline: string;
    heroSub: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    trustChips: string[];
    langPreviewTitle: string;
    langPreviewSub: string;
    previewNetBalance: string;
    previewIncome: string;
    previewExpense: string;
    previewToday: string;
    previewWeek: string;
    previewMonth: string;
    previewAddIncome: string;
    previewAddExpense: string;
    previewVehicleLabel: string;
    previewNotifTitle: string;
    previewNotifBody: string;
  }
> = {
  en: {
    navHome: 'Home',
    navFeatures: 'Features',
    navPrivacy: 'Privacy Policy',
    navTerms: 'Terms',
    downloadApp: 'Download App',
    heroHeadline: 'Every Taka In, Every Taka Out — Tracked Right on Your Phone.',
    heroSub:
      'CarBook is a private, offline-first mobile app built for vehicle owners in Bangladesh. Track daily income, fuel, repairs, document renewals, and encrypted backups in English & বাংলা with BDT (৳).',
    heroPrimaryCta: 'Download CarBook',
    heroSecondaryCta: 'See How It Works',
    trustChips: [
      'Works Completely Offline',
      'English & বাংলা',
      'BDT (৳) Default',
      'Encrypted Drive Backup',
    ],
    langPreviewTitle: 'Switch languages instantly without touching your records',
    langPreviewSub:
      'Every menu, chart label, category name, exported PDF summary, and expiry reminder adapts instantly when you switch between English and বাংলা.',
    previewNetBalance: 'Net Balance',
    previewIncome: 'Income',
    previewExpense: 'Expense',
    previewToday: 'Today',
    previewWeek: 'Weekly',
    previewMonth: 'Monthly',
    previewAddIncome: 'Add Income',
    previewAddExpense: 'Add Expense',
    previewVehicleLabel: 'Saved Vehicle',
    previewNotifTitle: 'Fitness Certificate Reminder',
    previewNotifBody: 'Expires in 7 days — 14 Jan 2027. Renew before your deadline.',
  },
  bn: {
    navHome: 'হোম',
    navFeatures: 'ফিচার',
    navPrivacy: 'গোপনীয়তা নীতি',
    navTerms: 'শর্তাবলি',
    downloadApp: 'অ্যাপ ডাউনলোড',
    heroHeadline: 'প্রতিটি টাকার আয় ও ব্যয় — এখন আপনার ফোনেই সুরক্ষিত।',
    heroSub:
      'কারবুক বাংলাদেশের গাড়ি মালিকদের জন্য তৈরি একটি ব্যক্তিগত, অফলাইন-ফার্স্ট মোবাইল অ্যাপ। দৈনিক ভাড়া, জ্বালানি, মেরামত, কাগজপত্রের মেয়াদ ও এনক্রিপ্টেড ব্যাকআপ রাখুন ইংরেজি ও বাংলায়।',
    heroPrimaryCta: 'কারবুক ডাউনলোড করুন',
    heroSecondaryCta: 'কীভাবে কাজ করে দেখুন',
    trustChips: [
      'সম্পূর্ণ অফলাইনে কাজ করে',
      'ইংরেজি ও বাংলা',
      'ডিফল্ট মুদ্রা টাকা (৳)',
      'এনক্রিপ্টেড ড্রাইভ ব্যাকআপ',
    ],
    langPreviewTitle: 'রেকর্ড অক্ষত রেখেই মুহূর্তে ভাষা পরিবর্তন করুন',
    langPreviewSub:
      'ইংরেজি ও বাংলায় সুইচ করার সাথে সাথেই মেনু, চার্ট, ক্যাটাগরি, পিডিএফ রিপোর্ট এবং মেয়াদোত্তীর্ণের নোটিফিকেশন সাথে সাথে বদলে যায়।',
    previewNetBalance: 'নিট ব্যালেন্স',
    previewIncome: 'আয়',
    previewExpense: 'ব্যয়',
    previewToday: 'আজ',
    previewWeek: 'সাপ্তাহিক',
    previewMonth: 'মাসিক',
    previewAddIncome: 'আয় যোগ',
    previewAddExpense: 'ব্যয় যোগ',
    previewVehicleLabel: 'সংরক্ষিত গাড়ি',
    previewNotifTitle: 'ফিটনেস সার্টিফিকেট রিমাইন্ডার',
    previewNotifBody: '৭ দিন পর মেয়াদ শেষ হবে — ১৪ জানুয়ারি ২০২৭। সময়মতো নবায়ন করুন।',
  },
};

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  summary: string;
  iconName: 'database' | 'shield' | 'lock' | 'bell' | 'eye' | 'file' | 'check' | 'refresh' | 'alert' | 'scale' | 'mail';
  color: 'emerald' | 'sky' | 'amber' | 'coral';
  paragraphs: string[];
  bullets?: string[];
}

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'offline-storage',
    number: '01',
    title: 'Offline-First & Local Data Storage',
    summary: 'Your vehicle records live directly on your phone — never on our servers.',
    iconName: 'database',
    color: 'emerald',
    paragraphs: [
      'CarBook is built so you can record every trip, fuel refill, driver salary payment, and document date without needing an internet connection. All financial records, vehicle profile details, custom categories, language preferences, and document expiry dates are stored locally on your Android device.',
      'We do not operate a central cloud database that copies or reads your vehicle finances. Internet connectivity is only used when you explicitly sign in to Google Drive to create, view, or restore an encrypted backup.',
    ],
  },
  {
    id: 'google-drive-scope',
    number: '02',
    title: 'Google Account & Drive Backup Scope',
    summary: 'CarBook only touches its own private backup folder on Google Drive.',
    iconName: 'shield',
    color: 'sky',
    paragraphs: [
      'If you choose to turn on cloud backup, CarBook requests permission solely to read and write inside its own private application data folder on your Google Drive.',
    ],
    bullets: [
      'CarBook never reads, scans, or collects your Gmail messages, contacts, or calendar.',
      'CarBook cannot view, modify, or delete any of your personal photos, spreadsheets, or other files stored in Google Drive.',
      'Disconnecting your Google account signs you out cleanly without deleting any local phone records or removing backups already stored in your Drive.',
    ],
  },
  {
    id: 'encryption-password',
    number: '03',
    title: 'Encryption & Backup Password',
    summary: 'Your backup password locks data on your phone before it ever uploads.',
    iconName: 'lock',
    color: 'amber',
    paragraphs: [
      'Before any backup leaves your device, CarBook encrypts the entire backup file using the Backup Password you create (minimum 8 characters). Only someone with both your Google account access and that exact Backup Password can unlock the backup file.',
      'Because CarBook does not store or transmit your Backup Password to any server, we cannot reset or recover a forgotten password. Please keep your Backup Password somewhere safe outside your phone.',
    ],
  },
  {
    id: 'pin-biometric',
    number: '04',
    title: 'PIN & Biometric Security',
    summary: 'PINs are never stored as plain text; fingerprints stay inside device hardware.',
    iconName: 'shield',
    color: 'emerald',
    paragraphs: [
      'You can protect CarBook with a 4-digit or 6-digit PIN and optional fingerprint or biometric unlock. Your PIN is never stored directly in plain readable text on the device.',
      'Biometric authentication is handled entirely by your phone’s built-in hardware security system. CarBook only receives a simple yes/no confirmation from Android and never accesses or stores fingerprint images. Wrong-attempt cooldown timers help prevent guessing without silently deleting your data.',
    ],
  },
  {
    id: 'local-notifications',
    number: '05',
    title: 'Local Document Expiry Notifications',
    summary: 'Reminders are scheduled on your phone and work 100% offline.',
    iconName: 'bell',
    color: 'amber',
    paragraphs: [
      'Expiry reminders for your Registration Certificate, Fitness Certificate, Tax Token, and Insurance are generated locally on your device using Android’s local notification scheduler. Alerts fire at 30 days before, 7 days before, 1 day before, and on the expiry date — no push server or internet connection is required.',
    ],
  },
  {
    id: 'no-collection',
    number: '06',
    title: 'No Unnecessary Data Collection & Your Controls',
    summary: 'You own your records. Export them, back them up, or delete them anytime.',
    iconName: 'eye',
    color: 'sky',
    paragraphs: [
      'CarBook does not sell personal information, run third-party advertising trackers, or monitor how you spend your money. When you export a multi-page PDF report, the file is created locally on your phone so you decide whether to save it, print it, or share it via WhatsApp or email.',
    ],
    bullets: [
      'Edit or delete individual income and expense records anytime with instant recalculation.',
      'Preview backup details before restoring so you never overwrite local records by surprise.',
      'Uninstalling the app removes local device storage (keep a valid encrypted Drive backup first if you plan to reinstall).',
    ],
  },
  {
    id: 'privacy-contact',
    number: '07',
    title: 'Questions & Privacy Contact',
    summary: 'Reach the CarBook developer directly for privacy inquiries.',
    iconName: 'mail',
    color: 'coral',
    paragraphs: [
      'If you have any questions about how CarBook handles local storage, Google Drive permissions, or encryption, please contact us at hello.shahinofficial@gmail.com. We aim to reply clearly in either English or বাংলা.',
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    number: '01',
    title: 'Acceptance of Terms & App Purpose',
    summary: 'CarBook is a personal record-keeping app designed for one vehicle per installation.',
    iconName: 'check',
    color: 'emerald',
    paragraphs: [
      'By installing or using CarBook, you agree to these Terms & Conditions. CarBook is designed as a simple, offline-first personal record-keeping tool to track daily income, expenses, profits, losses, and document expiry dates for a single vehicle per app installation.',
      'The app is intended for individual car, microbus, CNG, pickup, or rental vehicle owners in Bangladesh and elsewhere who want clear personal visibility into their vehicle’s finances.',
    ],
  },
  {
    id: 'user-responsibility',
    number: '02',
    title: 'User Responsibility & Data Accuracy',
    summary: 'You control what you enter — CarBook calculates totals for your convenience.',
    iconName: 'file',
    color: 'sky',
    paragraphs: [
      'You are responsible for verifying the accuracy of the amounts, categories, dates, notes, and document expiry dates you enter into CarBook. Timestamps follow Asia/Dhaka (Bangladesh) time by default.',
      'CarBook’s summaries, profit/loss calculations, and multi-page PDF exports are provided for convenience and personal tracking. They do not constitute official accounting, tax filing, audit, or legal advice.',
    ],
  },
  {
    id: 'forgotten-pin-password',
    number: '03',
    title: 'Security, Forgotten PIN & Backup Password',
    summary: 'We cannot bypass your lock or recover a lost Backup Password.',
    iconName: 'lock',
    color: 'coral',
    paragraphs: [
      'Because CarBook is privacy-first and never stores your PIN or Backup Password on an external server, there is no remote reset button.',
    ],
    bullets: [
      'If you forget your 4-digit or 6-digit PIN (and biometric unlock is unavailable), you will need to reinstall CarBook and restore your data from a valid encrypted Google Drive backup.',
      'Restoring an encrypted backup requires the exact Backup Password you created (8+ characters). If both your PIN and Backup Password are lost, CarBook cannot decrypt or recover those records.',
    ],
  },
  {
    id: 'automatic-backups',
    number: '04',
    title: 'Automatic Backups & Availability',
    summary: 'Daily backups run around 12:00 AM Bangladesh time and keep up to 30 versions.',
    iconName: 'refresh',
    color: 'sky',
    paragraphs: [
      'Optional Automatic Daily Backups are scheduled around 12:00 AM Bangladesh time. Successful completion depends on your phone having an active internet connection, sufficient Google Drive storage, and Android background/battery optimization settings allowing the scheduled job to run.',
      'CarBook retains up to the latest 30 daily backups in your private Drive app folder and never automatically deletes your newest valid backup. Before restoring any backup, CarBook shows a safe Restore Preview so you can confirm before replacing local records.',
    ],
  },
  {
    id: 'expiry-alerts',
    number: '05',
    title: 'Document Expiry Alerts',
    summary: 'Reminders help you plan ahead, but timely renewal remains your responsibility.',
    iconName: 'alert',
    color: 'amber',
    paragraphs: [
      'CarBook schedules local alerts 30 days before, 7 days before, 1 day before, and on the expiry date of your Registration Certificate, Fitness Certificate, Tax Token, and Insurance. Delivery depends on you granting notification permissions and keeping device power-saving settings from blocking alarms.',
      'CarBook is not liable for fines, penalties, or late fees if a notification is missed, delayed, or disabled. You remain responsible for renewing your official vehicle documents with BRTA and your insurer on time.',
    ],
  },
  {
    id: 'ip-liability',
    number: '06',
    title: 'Intellectual Property & Limitation of Liability',
    summary: 'Fair, plain-language protections for both you and the app.',
    iconName: 'scale',
    color: 'emerald',
    paragraphs: [
      'The CarBook app name, interface design, PDF layout templates, and underlying code remain the intellectual property of the CarBook developer. Your personal financial entries, vehicle details, and exported PDF reports belong completely to you.',
      'CarBook is provided “as is” without warranty of uninterrupted availability. To the maximum extent permitted by applicable law, the developer is not liable for indirect or consequential losses resulting from device damage, lost passwords, disabled permissions, or third-party cloud service outages.',
    ],
  },
  {
    id: 'updates-contact',
    number: '07',
    title: 'Updates to Terms & Contact',
    summary: 'We will keep these terms readable whenever the app evolves.',
    iconName: 'mail',
    color: 'sky',
    paragraphs: [
      'We may update these Terms & Conditions as CarBook adds new helpful features or clarifies existing behavior. The “Last Updated” date at the top of this page reflects the most recent revision.',
      'For questions, feedback, or support, write to us at hello.shahinofficial@gmail.com.',
    ],
  },
];
