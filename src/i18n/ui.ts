export const languages = { ms: 'BM', en: 'EN' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  ms: {
    'nav.services': 'Perkhidmatan',
    'nav.about': 'Tentang',
    'nav.packages': 'Pakej',
    'nav.insights': 'Insight',
    'nav.cta': 'Konsultasi Percuma',
    'nav.menu': 'Menu',

    'hero.eyebrow': 'Setiausaha syarikat · Perakaunan · Cukai · Zakat',
    'hero.l1': 'Daftar.',
    'hero.l2': 'Patuh.',
    'hero.l3': 'Berkembang.',
    'hero.lede':
      'Firma perkhidmatan korporat di Bandar Baru Bangi sejak 2009. Kami uruskan pematuhan SSM dan LHDN supaya anda boleh fokus pada perniagaan.',
    'hero.routerLabel': 'Saya perlukan bantuan untuk',
    'hero.routerPlaceholder': 'Pilih perkhidmatan…',
    'hero.routerGo': 'Mula',
    'hero.services': 'servis',

    'trust.since': 'Beroperasi sejak',
    'trust.mia': 'Ahli MIA',
    'trust.mof': 'Ejen Cukai Bertauliah',
    'trust.mofSub': 'Diluluskan Kementerian Kewangan',
    'trust.lzs': 'Wakil Zakat Sah',
    'trust.lzsSub': 'Lembaga Zakat Selangor',
    'trust.team': 'Pasukan',
    'trust.teamSub': 'Profesional berpengalaman',

    'risk.h1': 'Kurangkan risiko',
    'risk.h2': 'denda dan tarikh',
    'risk.h3': 'akhir terlepas',
    'risk.body':
      'Laporan pengurusan bulanan, pengiraan CP204 dan peringatan pemfailan SSM — semuanya diuruskan sebelum tarikh akhir, bukan selepas.',
    'risk.cta': 'Tempah Panggilan',
    'risk.cardTitle': 'Laporan Bulanan',
    'risk.cardChip': 'CP204 · 14 HARI',
    'risk.cardFoot': 'Aliran tunai · 7 bulan',

    'services.eyebrow': 'Perkhidmatan',
    'services.h': 'Enam bidang, satu firma',
    'services.lede': 'Setiap perkhidmatan diuruskan oleh pasukan yang sama yang menguruskan pemfailan anda hari ini — bukan dialih kepada ejen luar.',
    'services.itemsLabel': 'Termasuk',
    'services.more': 'lagi',
    'services.link': 'Lihat perkhidmatan',

    'packages.eyebrow': 'Pakej Permulaan',
    'packages.h': 'Satu bayaran, syarikat siap ditubuhkan',
    'packages.lede': 'Empat pakej pemerbadanan Sdn. Bhd. Harga muktamad, tiada caj tersembunyi.',
    'packages.baseline': 'Termasuk dalam semua pakej',
    'packages.popular': 'Paling Popular',
    'packages.cta': 'Pilih Pakej Ini',
    'packages.footnote': 'Harga pakej tertakluk kepada terma dan syarat. Item PERCUMA perlu dituntut dalam tempoh satu tahun dari tarikh pemerbadanan.',
    'packages.yes': 'Ya',
    'packages.compareLabel': 'Perbandingan',

    'footer.tagline': 'Setiausaha syarikat, perakaunan dan cukai untuk PKS Malaysia sejak 2009.',
    'footer.navHeading': 'Perkhidmatan',
    'footer.firmHeading': 'Firma',
    'footer.contactHeading': 'Hubungi',
    'footer.address': 'No 59-1, 57-1, 49-1, Jalan 7/7A, Seksyen 7, Bandar Baru Bangi, 43650, Selangor Darul Ehsan',
    'footer.entities': 'AMACC Sdn Bhd (1144269-H) · AMACC Management Services (M) Sdn Bhd (1342558-H) · AMACC Consulting Services Sdn Bhd (1378706-X)',
    'footer.rights': 'Hak Cipta Terpelihara.',
    'footer.preview': 'Pratonton reka bentuk — belum disiarkan secara rasmi.',

    'lang.switch': 'English',
  },
  en: {
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.packages': 'Packages',
    'nav.insights': 'Insights',
    'nav.cta': 'Free Consultation',
    'nav.menu': 'Menu',

    'hero.eyebrow': 'Corporate secretarial · Accounting · Tax · Zakat',
    'hero.l1': 'Register.',
    'hero.l2': 'Comply.',
    'hero.l3': 'Grow.',
    'hero.lede':
      'A corporate services firm in Bandar Baru Bangi since 2009. We handle SSM and LHDN compliance so you can get back to running the business.',
    'hero.routerLabel': 'I need help with',
    'hero.routerPlaceholder': 'Choose a service…',
    'hero.routerGo': 'Start',
    'hero.services': 'services',

    'trust.since': 'Operating since',
    'trust.mia': 'MIA Member',
    'trust.mof': 'Approved Tax Agent',
    'trust.mofSub': 'Ministry of Finance',
    'trust.lzs': 'Authorised Zakat Collector',
    'trust.lzsSub': 'Lembaga Zakat Selangor',
    'trust.team': 'Team',
    'trust.teamSub': 'Experienced professionals',

    'risk.h1': 'Reduce your risk',
    'risk.h2': 'of penalties and',
    'risk.h3': 'missed deadlines',
    'risk.body':
      'Monthly management reports, CP204 computations and SSM filing reminders — handled before the deadline, not after it.',
    'risk.cta': 'Book A Call',
    'risk.cardTitle': 'Monthly Report',
    'risk.cardChip': 'CP204 · 14 DAYS',
    'risk.cardFoot': 'Cash flow · 7 months',

    'services.eyebrow': 'Services',
    'services.h': 'Six disciplines, one firm',
    'services.lede': 'Every service is handled by the same team already managing your filings today — never routed out to a third-party agent.',
    'services.itemsLabel': 'Includes',
    'services.more': 'more',
    'services.link': 'View service',

    'packages.eyebrow': 'Startup Packages',
    'packages.h': 'One payment, a company ready to go',
    'packages.lede': 'Four Sdn. Bhd. incorporation packages. Final pricing, no hidden charges.',
    'packages.baseline': 'Included in every package',
    'packages.popular': 'Most Popular',
    'packages.cta': 'Choose This Package',
    'packages.footnote': 'Package pricing is subject to terms and conditions. FREE items must be claimed within one year of incorporation.',
    'packages.yes': 'Yes',
    'packages.compareLabel': 'Comparison',

    'footer.tagline': 'Corporate secretarial, accounting and tax for Malaysian SMEs since 2009.',
    'footer.navHeading': 'Services',
    'footer.firmHeading': 'Firm',
    'footer.contactHeading': 'Contact',
    'footer.address': 'No 59-1, 57-1, 49-1, Jalan 7/7A, Seksyen 7, Bandar Baru Bangi, 43650, Selangor Darul Ehsan',
    'footer.entities': 'AMACC Sdn Bhd (1144269-H) · AMACC Management Services (M) Sdn Bhd (1342558-H) · AMACC Consulting Services Sdn Bhd (1378706-X)',
    'footer.rights': 'All Rights Reserved.',
    'footer.preview': 'Design preview — not yet published live.',

    'lang.switch': 'Bahasa Melayu',
  },
} as const;

export function t(lang: Lang) {
  return (key: keyof (typeof ui)['ms']): string =>
    (ui[lang] as Record<string, string>)[key] ?? (ui.ms as Record<string, string>)[key];
}
