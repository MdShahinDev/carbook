import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatBdt,
  calculateSummary,
  filterTransactions,
  getExpiryStatus,
  computeExpenseRatio,
  toBengaliDigits,
  type CarBookTransaction,
} from './carbookFormat';

const sampleTransactions: CarBookTransaction[] = [
  {
    id: '1',
    type: 'income',
    categoryEn: 'Daily Rent',
    categoryBn: 'দৈনিক ভাড়া',
    noteEn: 'Airport pickup trip',
    noteBn: 'এয়ারপোর্ট পিকআপ ট্রিপ',
    amount: 4500.5,
    dateIso: '2026-12-23',
    timeLabel: '09:30 AM',
    periodTags: ['today', 'week', 'month'],
  },
  {
    id: '2',
    type: 'expense',
    categoryEn: 'Fuel',
    categoryBn: 'জ্বালানি',
    noteEn: 'Octane refill at Mohakhali',
    noteBn: 'মহাখালী থেকে অকটেন',
    amount: 1200.25,
    dateIso: '2026-12-23',
    timeLabel: '11:15 AM',
    periodTags: ['today', 'week', 'month'],
  },
  {
    id: '3',
    type: 'expense',
    categoryEn: 'Driver Salary',
    categoryBn: 'ড্রাইভারের বেতন',
    noteEn: 'Monthly salary advance',
    noteBn: 'মাসিক বেতন অগ্রিম',
    amount: 12000,
    dateIso: '2026-12-10',
    timeLabel: '06:00 PM',
    periodTags: ['month'],
  },
];

test('toBengaliDigits converts ASCII digits accurately', () => {
  assert.equal(toBengaliDigits('12,450.75'), '১২,৪৫০.৭৫');
});

test('formatBdt formats South Asian grouping and decimals in EN and BN', () => {
  assert.equal(formatBdt(124500, 'en'), '৳1,24,500');
  assert.equal(formatBdt(124500.5, 'en', { showDecimals: true }), '৳1,24,500.50');
  assert.equal(formatBdt(3300, 'bn'), '৳৩,৩০০');
  assert.equal(formatBdt(-450, 'en'), '−৳450');
  assert.equal(formatBdt(450, 'en', { showSign: true }), '+৳450');
});

test('calculateSummary preserves 2-decimal precision per period', () => {
  const today = calculateSummary(sampleTransactions, 'today');
  assert.equal(today.totalIncome, 4500.5);
  assert.equal(today.totalExpense, 1200.25);
  assert.equal(today.netBalance, 3300.25);
  assert.equal(today.count, 2);

  const month = calculateSummary(sampleTransactions, 'month');
  assert.equal(month.totalIncome, 4500.5);
  assert.equal(month.totalExpense, 13200.25);
  assert.equal(month.netBalance, -8699.75);
});

test('filterTransactions matches English and Bengali queries and type filter', () => {
  assert.equal(filterTransactions(sampleTransactions, 'airport').length, 1);
  assert.equal(filterTransactions(sampleTransactions, 'জ্বালানি').length, 1);
  assert.equal(filterTransactions(sampleTransactions, '', 'expense').length, 2);
  assert.equal(filterTransactions(sampleTransactions, 'driver', 'income').length, 0);
});

test('getExpiryStatus classifies valid, expiring soon, expired, and not set', () => {
  assert.equal(getExpiryStatus(null).status, 'not_set');
  assert.equal(getExpiryStatus(-3).status, 'expired');
  const soon = getExpiryStatus(12);
  assert.equal(soon.status, 'expiring_soon');
  assert.equal(soon.nextMilestoneDay, 7);
  assert.equal(getExpiryStatus(95).status, 'valid');
});

test('computeExpenseRatio balances percentages safely', () => {
  assert.deepEqual(computeExpenseRatio(0, 0), { incomePct: 50, expensePct: 50 });
  assert.deepEqual(computeExpenseRatio(3000, 1000), { incomePct: 75, expensePct: 25 });
});
