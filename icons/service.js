import { edge, path, round, smallCar } from '#draw';

export const about = {
  name: { en: 'Service', tr: 'Servis' },
  topic: 'Vehicles',
  sectors: ['electronics', 'automotive'],
  words: {
    en: ['maintenance', 'repair', 'wrench', 'spare parts'],
    tr: ['bakım', 'periyodik bakım', 'yedek parça', 'tamir'],
  },
  aliases: { sfSymbols: ['wrench', 'wrench.adjustable'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [17.4, 2.4, 0.3],
          [13.9, 5.9, 0.3],
          [14.5, 9.5, 0.3],
          [18.1, 10.1, 0.3],
          [21.6, 6.6, 0.3],
          [22, 11],
          [18, 14.8],
          [13.9, 14.2, 0.3],
          [6.4, 21.7],
          [2.3, 17.6],
          [9.8, 10.1, 0.3],
          [9.2, 6],
          [13, 2],
        ],
        p,
      ),
    ],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  wrench: {
    name: { en: 'Service, wrench', tr: 'Servis, anahtar' },
    words: { en: ['wrench'], tr: ['ingiliz anahtarı'] },
    draw,
  },
  lift: {
    name: { en: 'Service, lift', tr: 'Servis, lift' },
    words: { en: ['car lift'], tr: ['liftte araç', 'araç lifti'] },
    maxWeight: 1.9,
    draw: (p) => {
      const a = edge(p);
      const half = p.weight / 2;
      return {
        body: [smallCar(p, 5.4, 2, 0.66, { windshield: 0 })],
        details: p.simple ? null : ['M6.6 6.9H17.4'],
        lines: [
          `M${a} 17H${24 - a}M12 17V${round(22 - half)}M${p.roundCaps ? 7.6 : 6.6} ${round(22 - half)}H${p.roundCaps ? 16.4 : 17.4}`,
        ],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'service', 'wrench', 'spanner', 'repair', 'maintenance', 'fix', 'workshop', 'service center',
    'technician', 'mechanic', 'tools', 'something is broken', 'servicing', 'it stopped working',
    'get it fixed', 'garage repair', 'oil change', 'tune up', 'handyman', 'tool for bolts',
    'book a repair', 'assembly', 'send a technician', 'needs fixing', 'service points',
  ],
  tr: [
    'servis', 'bakım', 'tamir', 'ingiliz anahtarı', 'somun anahtarı', 'periyodik bakım', 'onarım',
    'arıza', 'yetkili servis', 'usta', 'teknik servis', 'aracım bozuldu', 'servis randevusu',
    'tamirci', 'anahtar takımı', 'teknik destek', 'kırıldı kim yapar', 'onarmaya gelin',
    'birden durdu bozuldu', 'makinem çalışmıyor', 'bakım zamanı geldi', 'tamirhane', 'sanayi',
    'vida sıkan alet', 'yağ değişimi', 'alet edevat', 'ustaya göster', 'servis noktaları',
    'bozulan ürünüm için', 'montaj', 'teknisyen çağır', 'oto tamir',
  ],
};
