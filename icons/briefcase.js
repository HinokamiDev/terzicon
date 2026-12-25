import { line, path, rect } from '#draw';

export const about = {
  name: { en: 'Briefcase', tr: 'İş çantası' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['business', 'commercial use'],
    tr: ['ticari kullanım', 'kurumsal', 'işletme', 'iş'],
  },
  aliases: { sfSymbols: ['briefcase'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(2, 7, 20, 14), p)],
    lines: [
      line(
        [
          [8, 7],
          [8, 2.6 + half],
          [16, 2.6 + half],
          [16, 7],
        ],
        p,
      ),
    ],
    details: ['M2 13.4H22'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'briefcase', 'business', 'work', 'job', 'office', 'corporate', 'business use', 'career',
    'portfolio', 'suitcase for work', 'for companies', 'professional', 'fleet business',
    'buying for my company', 'work with us', 'were hiring', 'lawyer bag', 'b2b',
    'looking for a job', 'office bag', 'attache case', 'vacancies', 'join our team',
    'corporate customers', 'employment', 'careers', 'jobs',
  ],
  tr: [
    'iş çantası', 'evrak çantası', 'çanta', 'kurumsal', 'ticari kullanım', 'işletme', 'iş', 'ofis',
    'kariyer', 'iş ilanları', 'saplı dikdörtgen çanta', 'kurumsal satış', 'şirketler için',
    'mesleki', 'şirketim için alacağım', 'bizimle çalışmak ister misiniz', 'iş arıyorum',
    'toplu alım firma için', 'işe giderken taşınan', 'avukat çantası', 'memur çantası',
    'bond çanta', 'kurumsal müşteri', 'personel alımı', 'meslek', 'evrak taşıma', 'iş başvurusu',
    'işe alım', 'patron çantası', 'firmalara özel', 'iş ilanı', 'insan kaynakları', 'çanta iş',
  ],
};
