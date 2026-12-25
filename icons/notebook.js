import { capInset, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Notebook', tr: 'Not defteri' },
  topic: 'School and science',
  sectors: ['books', 'education'],
  words: {
    en: ['notepad', 'stationery', 'take notes', 'journal'],
    tr: ['defter', 'kırtasiye', 'not al', 'ajanda', 'spiralli defter'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(4.4, 2, 16.6, 20), p)],
    details: ['M10 8H16.8', 'M10 12.4H16.8', 'M10 16.8H14'].slice(0, p.simple ? 2 : 3),
    lines: p.simple
      ? [`M${round(2 + capInset(p))} 8H6.4M${round(2 + capInset(p))} 16H6.4`]
      : [
          `M${round(2 + capInset(p))} 7H6.4M${round(2 + capInset(p))} 12H6.4M${round(2 + capInset(p))} 17H6.4`,
        ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'write it down', 'jot down', 'my notes', 'class notes', 'meeting notes', 'exercise book',
    'spiral notebook', 'diary', 'lined paper', 'scrapbook', 'sketchbook', 'dont forget this',
    'ledger', 'account book', 'bookkeeping', 'accounting', 'records', 'journal',
    'income and expenses', 'register', 'logbook', 'balance book', 'transactions',
  ],
  tr: [
    'okul defteri', 'çizgili defter', 'telli defter', 'karalama defteri', 'günlük tut',
    'aklıma geleni yaz', 'unutmamak için yaz', 'ders notları', 'notlarım', 'toplantı notu',
    'kareli defter', 'hatıra defteri', 'sayfaları olan defter', 'defter kalem al',
    'bir yere not edeyim', 'hesap defteri', 'defter', 'muhasebe defteri', 'not defteri',
    'kayıt defteri', 'defteri kebir', 'gelir gider', 'veresiye defteri', 'muhasebe', 'ajanda',
    'sarı defter', 'kayıt tut', 'cari hesap', 'borç alacak', 'kasa defteri', 'notebook',
  ],
};
