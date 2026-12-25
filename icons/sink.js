import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Sink', tr: 'Lavabo' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['basin', 'washbasin', 'kitchen sink'],
    tr: ['evye', 'el yıkama yeri', 'banyo lavabosu', 'mutfak lavabosu'],
  },
  aliases: { sfSymbols: ['sink'] },
};

export function draw(p) {
  return {
    body: ['M2 11.4H22C22 16 18.6 18.4 15 18.4H9C5.4 18.4 2 16 2 11.4z'],
    lines: ['M10 11.4V5.6A2.6 2.6 0 0 1 15.2 5.6V7.4', `M12 18.4V${round(22 - capInset(p))}`],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hand basin', 'wash your hands', 'hand washing station', 'clogged sink', 'water not draining',
    'plumbing', 'vanity basin', 'countertop basin', 'dishwashing tub', 'bowl under tap',
    'double sink', 'stainless sink', 'hand hygiene', 'wash area', 'pedestal basin',
    'drain cleaning', 'where to wash up', 'sink installation', 'washstand',
    'porcelain bowl for washing',
  ],
  tr: [
    'el yıkanan yer', 'el yıka', 'ellerimi yıkayacağım', 'musluk altındaki çanak', 'evye modelleri',
    'lavabo tıkandı', 'su gitmiyor', 'bulaşık teknesi', 'gider açma', 'porselen leğen',
    'banyo dolaplı lavabo', 'tezgah üstü lavabo', 'hijyen istasyonu', 'el hijyeni', 'abdest yeri',
    'yalak', 'kurna', 'çift gözlü evye', 'sıhhi tesisat', 'paslanmaz evye', 'yüz yıkama yeri',
    'tezgahtaki su teknesi', 'lavabo montajı', 'ellerini yıka uyarısı', 'ayaklı lavabo',
    'sıçramasın diye çanak',
  ],
};
