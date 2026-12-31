export const about = {
  name: { en: 'Ampersand', tr: 'Ve işareti' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: { en: ['and sign', 'and symbol', 'and'], tr: ['ve', 've sembolü', 'ampersan'] },
};

export function draw() {
  return {
    lines: [
      'M20 21L8.2 8.8C5.8 6 7.4 3 11 3C14 3 15.6 4.7 15.6 6.8C15.6 9.2 13.4 10.5 10.4 12C7 13.7 4.4 14.8 4.4 17.2C4.4 19.4 6.4 21 9.4 21C14.6 21 18.8 17.6 19.6 12.4',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'and character', 'shift 7', 'special character', 'symbol for and', 'company name sign',
    'fancy and', 'curly and', 'and between two names', 'joined with and', 'type symbol',
    'you and me', 'brand and brand', 'typography symbol', 'html entity', 'wedding initials',
    'logical and', 'shift seven key', 'company name and', 'joins two words',
    'wedding invitation and', 'logical and operator', 'looks like a pretzel', 'fancy and character',
    'and co',
  ],
  tr: [
    've anlamına gelen işaret', 've yerine kullanılan işaret', 'süslü ve', 'shift 6',
    'özel karakter', 'iki isim arası işaret', 'şirket adındaki işaret', 'kıvrımlı işaret',
    'sen ve ben', 'ortaklık işareti', 'klavyede ve işareti', 'tipografi işareti',
    'isimlerin arasındaki ve', 'sembol ekle', 'mantıksal ve', 'davetiyedeki ve işareti',
    've yerine yazılan işaret', 'şirket adındaki ve', 'kıvrımlı ve harfi',
    'iki ismi bağlayan işaret', 'düğümlü sekiz gibi harf', 'klavyede yedinin üstündeki',
    'and işareti', 'et işareti', 've bağlacı', 'düğün davetiyesindeki ve', 'iki adın arasına konan',
    'ahmet ve ortakları', 'kodda ve operatörü',
  ],
};
