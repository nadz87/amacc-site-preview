/**
 * Startup incorporation packages — verbatim pricing and inclusions from the live
 * site's four tiers. Most line items are identical across every tier (name search,
 * SSM incorporation, first BOD, up to 3 directors...); only ~12 things actually
 * differ. Modelling that as a comparison table, not four separate feature lists,
 * is what fixes "feature lists starting at different vertical positions" —
 * the alignment problem is solved structurally instead of with padding.
 */

export type TierValue = boolean | { ms: string; en: string };

export type Tier = {
  id: 'basic' | 'standard' | 'preferred' | 'premier';
  price: number;
  popular?: boolean;
  ms: { name: string };
  en: { name: string };
};

export const tiers: Tier[] = [
  { id: 'basic', price: 1899, ms: { name: 'Basic' }, en: { name: 'Basic' } },
  { id: 'standard', price: 2299, ms: { name: 'Standard' }, en: { name: 'Standard' } },
  { id: 'preferred', price: 3399, popular: true, ms: { name: 'Preferred' }, en: { name: 'Preferred' } },
  { id: 'premier', price: 3799, ms: { name: 'Premier' }, en: { name: 'Premier' } },
];

/** Identical across all four tiers — shown once as a summary line, not four times. */
export const baseline = {
  ms: [
    'Carian nama', 'Pemerbadanan SSM', 'Laporan ketidakupayaan',
    'Ahli lembaga pengarah pertama', 'Sijil SSM', 'Perakuan pemilik benefisial',
    'Maksimum 3 pengarah', 'Modal berbayar sehingga 3,000 saham',
  ],
  en: [
    'Name search', 'SSM incorporation', 'Insolvency report',
    'First board of directors', 'SSM certificate', 'Declaration of beneficial owner',
    'Up to 3 directors', 'Paid-up capital up to 3,000 shares',
  ],
};

export type Row = { id: string; ms: string; en: string; values: [TierValue, TierValue, TierValue, TierValue] };

const t = (ms: string, en: string): { ms: string; en: string } => ({ ms, en });

export const rows: Row[] = [
  {
    id: 'ctc',
    ms: 'Salinan CTC borang SSM (hardcopy)', en: 'Hardcopy CTC SSM form',
    values: [t('1 salinan', '1 copy'), t('3 salinan', '3 copies'), t('4 salinan', '4 copies'), t('4 salinan', '4 copies')],
  },
  {
    id: 'retainer',
    ms: 'Fee pengekalan pemilikan', en: 'Ownership retainer',
    values: [false, false, t('3 bulan', '3 months'), t('6 bulan', '6 months')],
  },
  {
    id: 'shareCert',
    ms: 'Sijil saham', en: 'Share certificates',
    values: [false, false, true, true],
  },
  {
    id: 'resolutionAppoint',
    ms: 'Resolusi lantik akauntan & ejen cukai pilihan', en: 'Resolution to appoint accountant & tax agent of choice',
    values: [false, true, true, true],
  },
  {
    id: 'resolutionBank',
    ms: 'Resolusi pembukaan akaun bank pertama', en: 'First bank account opening resolution',
    values: [false, true, true, true],
  },
  {
    id: 'ctcSet',
    ms: 'Set CTC (Seksyen 14, 15, 17 & 58/236(2))', en: 'CTC set (Sections 14, 15, 17 & 58/236(2))',
    values: [false, t('3 set', '3 sets'), t('4 set', '4 sets'), t('4 set', '4 sets')],
  },
  {
    id: 'consultancy',
    ms: 'Konsultasi 1 jam (cukai, simpan kira, akaun, audit)', en: '1-hour consultancy (tax, bookkeeping, accounts, audit)',
    values: [false, true, true, true],
  },
  {
    id: 'commonSeal',
    ms: 'Cop mohor syarikat', en: 'Common seal',
    values: [false, false, true, true],
  },
  {
    id: 'companyChop',
    ms: 'Cop syarikat untuk bank', en: 'Company chop for bank',
    values: [false, false, false, true],
  },
  {
    id: 'book',
    ms: 'Buku daftar syarikat', en: 'Company register book',
    values: [false, true, true, true],
  },
  {
    id: 'companyNotes',
    ms: 'Nota syarikat', en: 'Company notes',
    values: [false, false, true, true],
  },
  {
    id: 'financialAdvisory',
    ms: 'Nasihat kewangan', en: 'Financial advisory',
    values: [false, true, true, true],
  },
];
