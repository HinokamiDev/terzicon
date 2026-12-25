import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Data export', tr: 'Veri dışa aktar' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['export', 'export data', 'extract data', 'data dump'],
    tr: ['dışa aktar', 'veri çıkar', 'veriyi dışarı al', 'veri dökümü'],
  },
};

export function draw(p) {
  const tip = round(22 - tipInset(p));
  const x = round(14.3 - p.weight);
  const rim = 'M2 5.6C2.6 7.3 5 8.2 8.2 8.2S13.8 7.3 14.4 5.6';
  const head = line(
    [
      [tip - 3.2, 11.4],
      [tip, 14.6],
      [tip - 3.2, 17.8],
    ],
    noRadius(p),
  );
  return {
    // The store of a database with an opening in its wall.
    body: ['M2 5C2 3.2 4.8 2 8.2 2S14.4 3.2 14.4 5V19C14.4 20.8 11.6 22 8.2 22S2 20.8 2 19z'],
    details: [rim],
    lines: [`M${round(7 + capInset(p))} 14.6H${tip - 0.4}`, head],
    gap: [`M${x} 11.9H24V17.3H${x}z`],
    selected: {
      details: [rim, `M${round(7 + capInset(p))} 14.6H16`],
      lines: [`M${round(15.8 + capInset(p))} 14.6H${tip - 0.4}`, head],
      gap: [],
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'export csv', 'export to excel', 'export contacts', 'export orders', 'bulk export',
    'arrow out of a cylinder', 'arrow out of database', 'take my data with me', 'copy of my data',
    'download my data', 'download records', 'leave with my data', 'data portability',
    'report export', 'send data out', 'move data elsewhere', 'switching to another app',
    'give me all my records', 'arrow leaving a barrel', 'arrow out of stacked discs',
    'gdpr request', 'save as json', 'xml feed', 'download transactions', 'export for my accountant',
    'migrate away', 'download customer list',
  ],
  tr: [
    'dışarı aktar', 'excele aktar', 'csv olarak al', 'rehberi dışa aktar', 'siparişleri dışa aktar',
    'toplu dışa aktar', 'silindirden çıkan ok', 'veritabanından çıkan ok', 'verilerimi indir',
    'verilerimin kopyası', 'kayıtları dışarı al', 'verilerimi başka yere taşı', 'rapor olarak al',
    'döküm al', 'veri taşınabilirliği', 'dışarıya veri ver', 'başka programa geçiyorum',
    'bilgilerimi alıp gideyim', 'kayıtları excel olarak ver', 'teneke gibi şeyden çıkan ok',
    'varilden çıkan ok', 'eksport', 'export al', 'müşteri listesini indir',
    'hesabımı kapatmadan verimi al', 'kvkk veri talebi', 'muhasebeciye gönderilecek döküm',
    'xml çıktısı', 'json al', 'yedek dosyası çıkar', 'raporu dışarı çıkar',
    'hesap hareketlerini indir',
  ],
};
