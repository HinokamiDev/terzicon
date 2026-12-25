import { circle } from '#draw';

export const about = {
  name: { en: 'Copyright', tr: 'Telif hakkı' },
  topic: 'Time and documents',
  sectors: ['software', 'education'],
  words: {
    en: ['copyrighted', 'copyright sign', 'all rights reserved'],
    tr: ['telif', 'telif işareti', 'tüm hakları saklıdır'],
  },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: ['M15.2 8.8A4.5 4.5 0 1 0 15.2 15.2'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'copyright', 'c in a circle', 'c inside a circle', 'rights reserved', 'who owns this',
    'intellectual property', 'protected work', 'do not copy without permission', 'footer copyright',
    'copyright notice', 'author rights', 'content owner', 'licensed content', 'copyright claim',
    'image rights', 'creator rights', 'someone stole my photo', 'they copied my article',
    'report stolen content', 'tiny c at page bottom', 'can i use this picture', 'dmca', 'ip rights',
    'royalties', 'rights holder', 'register my work', 'usage permission', 'copy right',
  ],
  tr: [
    'daire içinde c', 'yuvarlak içinde c harfi', 'her hakkı saklıdır', 'eser sahibi',
    'fikri mülkiyet', 'izinsiz kopyalanamaz', 'telif bildirimi', 'telif ihlali', 'yazar hakları',
    'içerik kimin', 'sayfa altı telif', 'lisanslı içerik', 'korunan eser', 'telifli müzik',
    'görsel hakları', 'izinsiz kullanılamaz', 'resmimi izinsiz kullanmışlar',
    'çalıntı içerik bildir', 'benim yazımı kopyalamışlar', 'sitenin en altındaki yıl yazısı',
    'küçük yuvarlaktaki c', 'kopirayt', 'telif ödemesi', 'hak sahibi', 'eser tescili',
    'patent ve marka', 'kullanım hakları', 'alıntı yapma izni', 'yayın hakkı',
    'telif sorunu yaşadım', 'müziğin hakkı kimde',
  ],
};
