/**
 * The six services, with real deliverable counts and item lists taken from the live
 * site's own service pages. Unequal counts are the point: the accordion lets corporate
 * secretarial show 11 and zakat show 4 without pretending they are the same size.
 */

export type Service = {
  id: string;
  image: string;
  count: number;
  /** Short label for the collapsed rail — long names overflow the vertical strip. */
  rail: { ms: string; en: string };
  ms: { name: string; line1: string; line2?: string; blurb: string; items: string[] };
  en: { name: string; line1: string; line2?: string; blurb: string; items: string[] };
  href: { ms: string; en: string };
};

export const services: Service[] = [
  {
    id: 'setiausaha',
    image: '/img/services/setiausaha.jpg',
    count: 11,
    rail: { ms: 'Setiausaha', en: 'Secretarial' },
    ms: {
      name: 'Setiausaha Syarikat',
      line1: 'Setiausaha',
      line2: 'Syarikat',
      blurb: 'Sdn. Bhd. wajib melantik setiausaha syarikat. Kami uruskan semua pemfailan SSM.',
      items: [
        'Penubuhan & pendaftaran syarikat',
        'Penyata Tahunan (Annual Return)',
        'AGM / EGM & dokumentasi',
        'Penyelenggaraan rekod berkanun',
        'Pertukaran nama syarikat',
        'Pindaan modal saham',
        'Pejabat berdaftar',
        'Carian syarikat & salinan CTC',
        'Pemantauan pematuhan',
        'Penggulungan syarikat',
        'Pendaftaran MOF',
      ],
    },
    en: {
      name: 'Corporate Secretarial',
      line1: 'Corporate',
      line2: 'Secretarial',
      blurb: 'An Sdn. Bhd. must appoint a company secretary. We handle every SSM filing.',
      items: [
        'Company formation & incorporation',
        'Annual Return submission',
        'AGM / EGM & documentation',
        'Statutory record maintenance',
        'Company name changes',
        'Share capital adjustments',
        'Registered office',
        'Company searches & certified copies',
        'Compliance monitoring',
        'Strike-off procedures',
        'MoF registration',
      ],
    },
    href: { ms: '/perkhidmatan/setiausaha-syarikat/', en: '/en/services/corporate-secretarial/' },
  },
  {
    id: 'perakaunan',
    image: '/img/services/perakaunan.jpg',
    count: 6,
    rail: { ms: 'Perakaunan', en: 'Accounting' },
    ms: {
      name: 'Perakaunan & Simpan Kira',
      line1: 'Perakaunan',
      line2: '& Simpan Kira',
      blurb: 'Rekod kewangan yang kemas kini supaya keputusan harian anda berasaskan angka betul.',
      items: [
        'Laporan pengurusan bulanan',
        'Pembentangan prestasi bulanan',
        'Penyediaan penyata kewangan',
        'Latihan simpan kira untuk staf',
        'Langganan perisian perakaunan',
        'Perakaunan tahunan & separuh tahun',
      ],
    },
    en: {
      name: 'Accounting & Bookkeeping',
      line1: 'Accounting',
      line2: '& Bookkeeping',
      blurb: 'Current financial records, so your day-to-day decisions rest on real numbers.',
      items: [
        'Monthly management reports',
        'Monthly performance presentation',
        'Financial statement preparation',
        'Bookkeeping training for staff',
        'Accounting software subscription',
        'Yearly & half-yearly accounting',
      ],
    },
    href: { ms: '/perkhidmatan/perakaunan/', en: '/en/services/accounting/' },
  },
  {
    id: 'cukai',
    image: '/img/services/cukai.jpg',
    count: 8,
    rail: { ms: 'Cukai', en: 'Taxation' },
    ms: {
      name: 'Cukai',
      line1: 'Cukai',
      blurb: 'Pemfailan LHDN untuk individu dan syarikat, dihantar sebelum tarikh akhir.',
      items: [
        'Borang BE — cukai individu (pekerjaan)',
        'Borang B — individu & perniagaan',
        'Borang C — cukai syarikat',
        'Borang CP204 — anggaran cukai',
        'Pengiraan & peringatan CP204',
        'Borang E & EA — majikan',
        'Pengiraan cukai korporat',
        'Nasihat bayaran ansuran',
      ],
    },
    en: {
      name: 'Taxation',
      line1: 'Taxation',
      blurb: 'LHDN filing for individuals and companies, submitted ahead of the deadline.',
      items: [
        'Form BE — individual (employment)',
        'Form B — individual & enterprise',
        'Form C — corporate tax',
        'Form CP204 — tax estimate',
        'CP204 computation & reminders',
        'Forms E & EA — employers',
        'Corporate tax computation',
        'Instalment payment advice',
      ],
    },
    href: { ms: '/perkhidmatan/cukai/', en: '/en/services/taxation/' },
  },
  {
    id: 'zakat',
    image: '/img/services/zakat.jpg',
    count: 4,
    rail: { ms: 'Zakat', en: 'Zakat' },
    ms: {
      name: 'Zakat',
      line1: 'Zakat',
      blurb: 'Wakil sah Lembaga Zakat Selangor. Bayaran layak rebat cukai tahun semasa.',
      items: [
        'Zakat pendapatan peribadi',
        'Zakat perniagaan & syarikat',
        'SPG — Skim Potongan Gaji',
        'i-Wakalah — agihan zakat',
      ],
    },
    en: {
      name: 'Zakat',
      line1: 'Zakat',
      blurb: 'An authorised LZS representative. Payments qualify for current-year tax rebate.',
      items: [
        'Personal income zakat',
        'Business & company zakat',
        'SPG — salary deduction scheme',
        'i-Wakalah — zakat distribution',
      ],
    },
    href: { ms: '/perkhidmatan/zakat/', en: '/en/services/zakat/' },
  },
  {
    id: 'nasihat',
    image: '/img/services/nasihat.jpg',
    count: 6,
    rail: { ms: 'Nasihat', en: 'Advisory' },
    ms: {
      name: 'Nasihat Perniagaan',
      line1: 'Nasihat',
      line2: 'Perniagaan',
      blurb: 'Analisis penyata kewangan anda, kemudian nasihat yang boleh ditindak.',
      items: [
        'Analisis penyata kewangan',
        'Pemantauan prestasi perniagaan',
        'Nasihat pengurusan & operasi',
        'Nasihat sumber manusia',
        'Perancangan cukai',
        'Strategi pertumbuhan',
      ],
    },
    en: {
      name: 'Business Advisory',
      line1: 'Business',
      line2: 'Advisory',
      blurb: 'We read your financial statements, then give advice you can actually act on.',
      items: [
        'Financial statement analysis',
        'Business performance monitoring',
        'Management & operations advice',
        'Human resource advice',
        'Tax planning',
        'Growth strategy',
      ],
    },
    href: { ms: '/perkhidmatan/nasihat-perniagaan/', en: '/en/services/business-advisory/' },
  },
  {
    id: 'permulaan',
    image: '/img/services/permulaan.jpg',
    count: 10,
    rail: { ms: 'Start Up', en: 'Start Up' },
    ms: {
      name: 'Start Up Genius',
      line1: 'Start Up',
      line2: 'Genius',
      blurb: 'Untuk usahawan yang baru mula — dari model perniagaan hingga kutipan modal.',
      items: [
        'Business model canvas',
        'Unjuran kewangan',
        'Pembangunan perniagaan',
        'Strategi go-to-market',
        'Pelan jualan & pemasaran',
        'Penyediaan pitch deck',
        'Kutipan modal & rangkaian',
        'Pengurusan eksekutif interim',
        'Pembentukan lembaga penasihat',
        'Strategi keluar (exit)',
      ],
    },
    en: {
      name: 'Start Up Genius',
      line1: 'Start Up',
      line2: 'Genius',
      blurb: 'For founders starting out — from business model through to raising capital.',
      items: [
        'Business model canvas',
        'Financial forecasting',
        'Business development',
        'Go-to-market strategy',
        'Sales & marketing plan',
        'Pitch deck preparation',
        'Capital raise & network',
        'Interim executive management',
        'Advisory board recruitment',
        'Exit strategy',
      ],
    },
    href: { ms: '/perkhidmatan/start-up-genius/', en: '/en/services/start-up-genius/' },
  },
];
