import { around, capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Virus', tr: 'Virüs' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['germ', 'bacteria', 'disease', 'infection', 'pandemic'],
    tr: ['mikrop', 'bakteri', 'hastalık', 'salgın', 'bulaşıcı'],
  },
};

export function draw(p) {
  const n = 8;
  return {
    body: [circle(12, 12, 6.2)],
    dots: [circle(10.2, 10.6, 1.3), circle(14, 13.4, 1.5)],
    lines: around(
      n,
      (a) =>
        `M${round(12 + 5.6 * Math.cos(a))} ${round(12 + 5.6 * Math.sin(a))}L${round(12 + (8.8 - capInset(p) * 0) * Math.cos(a))} ${round(12 + 8.8 * Math.sin(a))}`,
    ),
    solid: around(n, (a) =>
      circle(round(12 + 9 * Math.cos(a)), round(12 + 9 * Math.sin(a)), p.simple ? 1.3 : 1.2),
    ),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'caught a cold', 'quarantine', 'spiky ball', 'contagious', 'my computer is infected', 'spyware',
    'trojan', 'disinfect', 'sanitizer', 'kills germs', 'immune system', 'epidemic', 'virus', 'germ',
    'infection', 'disease', 'pathogen', 'covid', 'flu', 'malware', 'virus scan', 'pandemic',
    'outbreak', 'antivirus', 'microbe', 'bacteria', 'amoeba', 'microorganism', 'single cell',
    'microbiology', 'probiotic', 'antibacterial', 'hygiene', 'gut flora',
  ],
  tr: [
    'ateşim çıktı', 'nezle oldum', 'yatak döşek yattım', 'salgın var mı', 'karantina',
    'maske mesafe', 'üstü çıkıntılı top', 'mikroskopta görünen', 'bilgisayarım yavaşladı',
    'telefonuma bir şey bulaştı', 'güvenlik taraması', 'casus yazılım', 'dezenfektan', 'bağışıklık',
    'mikrop öldürücü', 'virüs', 'mikrop', 'salgın', 'enfeksiyon', 'hastalık bulaşması', 'korona',
    'grip', 'zararlı yazılım', 'virüs taraması', 'patojen', 'dikenli yuvarlak', 'bulaşıcı hastalık',
    'antivirüs', 'pandemi', 'bilgisayarımda virüs var', 'bakteri', 'amip', 'mikroorganizma',
    'tek hücreli', 'mikroskobik canlı', 'hijyen', 'antibakteriyel', 'probiyotik',
    'enfeksiyon etkeni', 'mikrobiyoloji', 'bağırsak florası', 'küf mantarı', 'mikroskopla görülen',
    'dezenfekte et',
  ],
};
